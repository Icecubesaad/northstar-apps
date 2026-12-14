# DualStore

FastAPI document manager with independent persistence: local drafts/bookmarks in SQLite at LOCAL_SQLITE_PATH (default ./data/local_cache.db), and canonical published documents in PostgreSQL at DATABASE_URL. Health checks both stores.

## Local run

Requires Python 3.12 and PostgreSQL 16. Install requirements, set DATABASE_URL to a reachable database, and run uvicorn main:app --reload --port 4300. Run pytest with PostgreSQL available. docker compose up --build provides a synthetic database. Routes /api/local-notes and /api/documents support create, list, detail, update, and delete. Use synthetic data only.
