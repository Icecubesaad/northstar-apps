# Verification

Build with docker build -t dualstore .. Tests require DATABASE_URL pointing to PostgreSQL and isolate local SQLite in a temporary path. Run pytest, confirm health reports both stores, then test both route families independently. Compose starts the PostgreSQL service; LOCAL_SQLITE_PATH remains separate.
