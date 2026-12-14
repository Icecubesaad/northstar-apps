# Verification

- `npm test` validates job input, echo/sum results, file-queue completion, retries, and dead-letter handling.
- `docker build -t queueforge .` installs from the package manifest and runs node:test in a separate stage.
- Runtime checks cover file-queue result persistence, Redis ingestion/dead-letter handling, and clean SIGTERM/SIGINT exit. This worker intentionally has no public port or HTTP service.
