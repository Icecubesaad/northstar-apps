# Verification

- `mvn test` covers health, validation, expense CRUD, and category totals using MockMvc.
- `docker build -t ledgerlite .` runs tests in the Maven build stage.
- Container smoke: health, create/read/update/list, category totals, delete, and missing-record response.
