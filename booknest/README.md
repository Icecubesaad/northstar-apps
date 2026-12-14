# BookNest

BookNest is a Laravel appointment-booking API backed by MySQL. It supports appointment creation, listing, lookup, updates, deletion, date filtering, input validation, and overlap prevention.

## Run locally

Requires PHP 8.2 or 8.3 with `pdo_mysql`, `mbstring`, `xml`, and `dom`, Composer, and MySQL 8. Set `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, and `DB_PASSWORD`; defaults target a local `booknest` database. Install with `composer install`, migrate with `php artisan migrate`, then serve with `php artisan serve`.

The API is under `/api`: `GET /health`, `GET/POST /appointments`, `GET/PUT/PATCH/DELETE /appointments/{id}`. Appointment JSON uses `customer_name`, `customer_email`, `starts_at`, `ends_at`, and optional `notes`. Times use ISO-8601 or SQL datetime strings. Overlaps and non-positive time windows return 422.

With Docker Compose, run `docker compose up --build`; the API is available at `http://localhost:8080`.

## Environment

`DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, and `DB_PASSWORD` configure MySQL. `APP_KEY` may be set for a deployment; the committed default is only a synthetic local-demo key.
