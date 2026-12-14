# LedgerLite

A Spring Boot expense API with in-memory CRUD, validation, and category totals. Routes: `GET /health`, `GET/POST /expenses`, `GET/PUT/DELETE /expenses/{id}`, and `GET /expenses/totals`. Amounts must be positive with at most two decimals; dates use `YYYY-MM-DD`. Data uses synthetic examples and resets on restart.

## Run locally

Install Java 21 and Maven, then run `mvn test` and `mvn spring-boot:run`. Set `SERVER_PORT` to change the default listener at 8080. Create an expense with `curl -X POST localhost:8080/expenses -H 'content-type: application/json' -d '{"description":"Coffee","amount":4.50,"category":"Food","date":"2026-12-01"}'`. Container: `docker build -t ledgerlite . && docker run --rm -p 8080:8080 ledgerlite`. No secrets or external database are needed.
