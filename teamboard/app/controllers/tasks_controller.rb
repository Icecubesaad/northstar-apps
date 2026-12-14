class TasksController < ApplicationController
  before_action :set_task, only: %i[show update destroy]
  def index = render json: Project.find(params[:project_id]).tasks.order(:id)
  def show = render json: @task
  def create
    project = Project.find_by(id: params[:project_id])
    return render json: {error: "Project not found"}, status: :not_found unless project
    task = project.tasks.new(task_params)
    return render json: task.errors, status: :unprocessable_entity unless task.save
    render json: task, status: :created
  end
  def update
    return render json: @task.errors, status: :unprocessable_entity unless @task.update(task_params)
    render json: @task
  end
  def destroy = (@task.destroy; head :no_content)
  private
  def set_task
    @task = Task.find_by(id: params[:id])
    render json: {error: "Task not found"}, status: :not_found unless @task
  end
  def task_params = params.permit(:title, :description, :status, :due_date)
end
