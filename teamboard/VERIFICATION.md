# Verification

With PostgreSQL configured, run `bundle install`, `ruby bin/rails db:migrate`, and `RAILS_ENV=test ruby bin/rails db:create db:migrate test`. Build using `docker build -t teamboard .`. Runtime checks cover `/health`, project and task CRUD, accepted task transitions, and rejection of invalid transitions.
