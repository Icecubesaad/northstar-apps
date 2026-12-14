'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');

function parseJob(raw) {
  let job;
  try { job = JSON.parse(raw); } catch { throw new Error('job must be valid JSON'); }
  if (!job || Array.isArray(job) || typeof job !== 'object') throw new Error('job must be an object');
  if (typeof job.id !== 'string' || !/^[\w-]{1,80}$/.test(job.id)) throw new Error('invalid job id');
  if (!['echo', 'sum'].includes(job.type)) throw new Error('type must be echo or sum');
  if (job.type === 'sum' && (!Array.isArray(job.payload) || !job.payload.length || job.payload.some(x => typeof x !== 'number' || !Number.isFinite(x)))) throw new Error('sum payload must be finite numbers');
  job.attempts = job.attempts || 0;
  if (!Number.isInteger(job.attempts) || job.attempts < 0) throw new Error('invalid attempts');
  return job;
}
async function processJob(job) { return job.type === 'echo' ? (job.payload === undefined ? null : job.payload) : job.payload.reduce((a, b) => a + b, 0); }
async function consume(dir, maxAttempts, processor) {
  const paths = {};
  for (const name of ['pending', 'processing', 'completed', 'dead']) { paths[name] = path.join(dir, name); await fs.mkdir(paths[name], { recursive: true }); }
  const file = (await fs.readdir(paths.pending)).filter(x => x.endsWith('.json')).sort()[0];
  if (!file) return false;
  const active = path.join(paths.processing, file);
  try { await fs.rename(path.join(paths.pending, file), active); } catch (e) { if (e.code === 'ENOENT') return false; throw e; }
  const raw = await fs.readFile(active, 'utf8');
  let job;
  try {
    job = parseJob(raw);
    const result = await processor(job);
    await fs.writeFile(path.join(paths.completed, job.id + '.json'), JSON.stringify({ id: job.id, status: 'completed', result }) + '\n');
  } catch (e) {
    const id = job ? job.id : 'invalid-' + crypto.randomUUID();
    if (!job) await fs.writeFile(path.join(paths.dead, id + '.json'), JSON.stringify({ status: 'dead', raw, error: e.message }));
    else if (job.attempts + 1 >= maxAttempts) await fs.writeFile(path.join(paths.dead, id + '.json'), JSON.stringify({ ...job, status: 'dead', attempts: job.attempts + 1, error: e.message }));
    else await fs.writeFile(path.join(paths.pending, id + '.json'), JSON.stringify({ ...job, attempts: job.attempts + 1 }));
  } finally { await fs.rm(active, { force: true }); }
  return true;
}
async function runFile(dir) {
  let stop = false; const signal = () => { stop = true; };
  process.on('SIGTERM', signal); process.on('SIGINT', signal);
  try {
    await fs.mkdir(dir, { recursive: true }); console.log('queueforge: file worker ' + dir);
    while (!stop) { if (!await consume(dir, Number(process.env.MAX_ATTEMPTS || 3), processJob)) await new Promise(r => setTimeout(r, 500)); }
  } finally { process.off('SIGTERM', signal); process.off('SIGINT', signal); }
  console.log('queueforge: shutdown complete');
}
async function runRedis(url) {
  const { createClient } = require('redis'); const client = createClient({ url });
  client.on('error', e => console.error('queueforge: Redis ' + e.message)); await client.connect();
  const key = process.env.REDIS_QUEUE_KEY || 'queueforge:jobs'; const dead = key + ':dead';
  const max = Number(process.env.MAX_ATTEMPTS || 3); let stop = false; const signal = () => { stop = true; };
  process.on('SIGTERM', signal); process.on('SIGINT', signal);
  try {
    console.log('queueforge: Redis worker ' + key);
    while (!stop) {
      const item = await client.blPop(key, 1); if (!item) continue;
      let job;
      try { job = parseJob(item.element); const result = await processJob(job); console.log(JSON.stringify({ id: job.id, status: 'completed', result })); }
      catch (e) {
        if (!job) await client.rPush(dead, JSON.stringify({ status: 'dead', raw: item.element, error: e.message }));
        else if (job.attempts + 1 >= max) await client.rPush(dead, JSON.stringify({ ...job, status: 'dead', attempts: job.attempts + 1, error: e.message }));
        else await client.rPush(key, JSON.stringify({ ...job, attempts: job.attempts + 1 }));
      }
    }
  } finally { process.off('SIGTERM', signal); process.off('SIGINT', signal); await client.quit(); }
  console.log('queueforge: shutdown complete');
}
if (require.main === module) {
  const max = Number(process.env.MAX_ATTEMPTS || 3);
  if (!Number.isInteger(max) || max < 1) { console.error('MAX_ATTEMPTS must be positive'); process.exitCode = 1; }
  else (process.env.REDIS_URL ? runRedis(process.env.REDIS_URL) : runFile(process.env.QUEUE_DIR || './queue')).catch(e => { console.error('queueforge: ' + e.message); process.exitCode = 1; });
}
module.exports = { parseJob, processJob, consume };
