# TeamBoard

Rails API for project tracking, backed by PostgreSQL. Install Ruby 3.3 and Bundler, configure `DB_HOST`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME`, then run `bundle install`, `ruby bin/rails db:migrate`, and `ruby bin/rails server`. `GET /health` checks the database. Projects use `/projects`; nested tasks use `/projects/:project_id/tasks` and `/tasks/:id`. Task states are `todo`, `in_progress`, and `done`.
