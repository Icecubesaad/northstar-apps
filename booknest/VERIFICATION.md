# Verification

Run `composer install`, configure the MySQL environment variables, then run `php artisan migrate` and `composer test`. PHPUnit uses `RefreshDatabase` and exercises API health, appointment CRUD, date filtering, invalid time ranges, and overlap rejection.

Build with `docker build -t booknest .`; `docker compose up --build` starts the API and MySQL. Verify `GET /api/health` then create, list, update, and delete a synthetic appointment and confirm an overlapping request returns 422.
