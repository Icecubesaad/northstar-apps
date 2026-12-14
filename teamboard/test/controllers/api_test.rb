require "test_helper"
class ApiTest < ActionDispatch::IntegrationTest
  test "project and task lifecycle with status validation" do
    post "/projects", params: {name: "Launch plan", description: "Release checklist"}, as: :json
    assert_response :created
    project_id = response.parsed_body.fetch("id")
    post "/projects/#{project_id}/tasks", params: {title: "Draft notes"}, as: :json
    assert_response :created
    task_id = response.parsed_body.fetch("id")
    patch "/tasks/#{task_id}", params: {status: "in_progress"}, as: :json
    assert_response :success
    patch "/tasks/#{task_id}", params: {status: "blocked"}, as: :json
    assert_response :unprocessable_entity
    get "/projects/#{project_id}"
    assert_equal "Draft notes", response.parsed_body.fetch("tasks").first.fetch("title")
    delete "/tasks/#{task_id}"
    assert_response :no_content
    delete "/projects/#{project_id}"
    assert_response :no_content
  end
  test "health checks the database" do
    get "/health"
    assert_response :success
    assert_equal "connected", response.parsed_body.fetch("database")
  end
end
