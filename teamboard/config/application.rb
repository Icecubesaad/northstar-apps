require_relative "boot"
require "rails/all"
Bundler.require(*Rails.groups)
module Teamboard
  class Application < Rails::Application
    config.load_defaults 7.2
    config.api_only = true
    config.secret_key_base = ENV.fetch("SECRET_KEY_BASE", "local-demo-secret-key-base")
    config.autoload_lib(ignore: %w[assets tasks])
  end
end
