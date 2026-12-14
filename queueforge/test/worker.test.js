'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { parseJob, processJob, consume } = require('../src/worker');

test('validates and processes echo and sum jobs', async () => {
  assert.deepEqual(await processJob(parseJob('{"id":"a-1","type":"echo","payload":{"ok":true}}')), { ok: true });
  assert.equal(await processJob(parseJob('{"id":"sum1","type":"sum","payload":[2,3,5]}')), 10);
  assert.throws(() => parseJob('{'), /valid JSON/);
  assert.throws(() => parseJob('{"id":"../bad","type":"echo"}'), /invalid job id/);
  assert.throws(() => parseJob('{"id":"x","type":"sum","payload":[1,"bad"]}'), /finite numbers/);
});

test('consumes a file job and writes its result', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'queueforge-'));
  try {
    await fs.mkdir(path.join(dir, 'pending'));
    await fs.writeFile(path.join(dir, 'pending', 'one.json'), '{"id":"one","type":"sum","payload":[4,6]}');
    assert.equal(await consume(dir, 3, processJob), true);
    const result = JSON.parse(await fs.readFile(path.join(dir, 'completed', 'one.json'), 'utf8'));
    assert.equal(result.result, 10);
    assert.equal(await consume(dir, 3, processJob), false);
  } finally { await fs.rm(dir, { recursive: true, force: true }); }
});

test('retries failed work and dead-letters at the attempt limit', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'queueforge-'));
  try {
    await fs.mkdir(path.join(dir, 'pending'));
    await fs.writeFile(path.join(dir, 'pending', 'retry.json'), '{"id":"retry","type":"echo","payload":"synthetic"}');
    const fail = async () => { throw new Error('temporary failure'); };
    await consume(dir, 2, fail);
    const retry = JSON.parse(await fs.readFile(path.join(dir, 'pending', 'retry.json'), 'utf8'));
    assert.equal(retry.attempts, 1);
    await consume(dir, 2, fail);
    const dead = JSON.parse(await fs.readFile(path.join(dir, 'dead', 'retry.json'), 'utf8'));
    assert.equal(dead.status, 'dead');
    assert.equal(dead.attempts, 2);
  } finally { await fs.rm(dir, { recursive: true, force: true }); }
});
