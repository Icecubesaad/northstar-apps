class ProjectsController < ApplicationController
  before_action :set_project, only: %i[show update destroy]
  def index = render json: Project.includes(:tasks).order(:id).as_json(include: :tasks)
  def show = render json: @project.as_json(include: :tasks)
  def create
    project = Project.new(project_params)
    return render json: project.errors, status: :unprocessable_entity unless project.save
    render json: project, status: :created
  end
  def update
    return render json: @project.errors, status: :unprocessable_entity unless @project.update(project_params)
    render json: @project
  end
  def destroy = (@project.destroy; head :no_content)
  private
  def set_project
    @project = Project.find_by(id: params[:id])
    render json: {error: "Project not found"}, status: :not_found unless @project
  end
  def project_params = params.permit(:name, :description)
end
