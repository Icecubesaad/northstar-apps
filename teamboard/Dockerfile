FROM ruby:3.3-slim
RUN apt-get update && apt-get install -y --no-install-recommends build-essential libpq-dev nodejs && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY Gemfile ./
RUN bundle install
COPY . .
RUN RAILS_ENV=production SECRET_KEY_BASE=local-build-key bundle exec ruby bin/rails assets:precompile
EXPOSE 3000
CMD ["sh", "-c", "bundle exec ruby bin/rails db:migrate && bundle exec ruby bin/rails server -b 0.0.0.0"]
