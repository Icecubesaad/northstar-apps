# EventPulse

Django API for queued notifications backed by PostgreSQL, with Celery workers using Redis. New messages persist with `queued` status; the worker marks them `sent` and records a timestamp.

## Run

With Docker Compose: `docker compose up --build`; the API listens on port 8000. Send `POST /api/notifications` with JSON `{ "recipient": "demo@example.test", "message": "Synthetic demo message" }`. `GET /api/notifications/:id` reads the resulting status. `GET /api/health` checks both Postgres and Redis.

Local setup requires Python 3.12, PostgreSQL, and Redis. Install `requirements.txt`, set `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, and `REDIS_URL`, run `python manage.py migrate`, then start `python manage.py runserver` and `celery -A eventpulse worker --loglevel=info` in separate terminals.
