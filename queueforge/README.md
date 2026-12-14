# QueueForge

QueueForge is a worker-only process; it exposes no HTTP endpoint. Jobs are JSON objects with `id`, `type`, and `payload`. Supported types: `echo` returns the payload and `sum` adds an array of finite numbers. Failed processing is retried up to `MAX_ATTEMPTS` (default 3), then sent to a dead-letter queue.

## Local file queue

Install Node.js 20+ and run `npm install && npm test`. Put `.json` job files in `QUEUE_DIR/pending` (default `./queue/pending`), then run `npm start`. Results appear in `completed/`, invalid or exhausted jobs in `dead/`; in-flight jobs are kept under `processing/`. Example job: `{"id":"sum-1","type":"sum","payload":[2,3,5]}`. Set `MAX_ATTEMPTS` to change retry count. SIGTERM and SIGINT stop the worker cleanly.

## Redis

Set `REDIS_URL` to enable Redis mode; the worker blocks on `REDIS_QUEUE_KEY` (default `queueforge:jobs`) and pushes exhausted jobs to the `:dead` list. Example: `redis-cli LPUSH queueforge:jobs '{"id":"sum-1","type":"sum","payload":[2,3,5]}'`. The file queue is used when `REDIS_URL` is unset. Container builds run tests: `docker build -t queueforge .`; local mode persists in `/data/queue` when mounted. No secrets are included.
