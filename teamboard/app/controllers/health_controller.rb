class HealthController < ApplicationController
  def show
    ActiveRecord::Base.connection.select_value("SELECT 1")
    render json: {status: "ok", database: "connected"}
  rescue ActiveRecord::ConnectionNotEstablished, ActiveRecord::StatementInvalid
    render json: {error: "database unavailable"}, status: :service_unavailable
  end
end
