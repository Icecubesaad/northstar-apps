# Verification

Local functional tests: `DB_ENGINE=sqlite python manage.py test`. Build with `docker build -t eventpulse .`. Runtime: `docker compose up --build`; confirm `/api/health` reports Postgres and Redis connected, enqueue a synthetic notification, then poll its endpoint until a worker updates status to `sent` and sets `sent_at`.
