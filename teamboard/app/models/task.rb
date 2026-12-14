class Task < ApplicationRecord
  belongs_to :project
  STATUSES = %w[todo in_progress done].freeze
  validates :title, presence: true, length: {maximum: 180}
  validates :status, inclusion: {in: STATUSES}
  validate :valid_status_transition, if: :will_save_change_to_status?

  private
  def valid_status_transition
    allowed = {"todo" => %w[todo in_progress], "in_progress" => %w[todo in_progress done], "done" => %w[done todo]}
    errors.add(:status, "transition is not allowed") unless allowed.fetch(status_in_database || "todo", []).include?(status)
  end
end
