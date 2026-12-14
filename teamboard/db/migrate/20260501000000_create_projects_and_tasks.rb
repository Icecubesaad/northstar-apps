class CreateProjectsAndTasks < ActiveRecord::Migration[7.2]
  def change
    create_table :projects do |t|
      t.string :name, null: false
      t.text :description, null: false, default: ""
      t.timestamps
    end
    create_table :tasks do |t|
      t.references :project, null: false, foreign_key: {on_delete: :cascade}
      t.string :title, null: false
      t.text :description, null: false, default: ""
      t.string :status, null: false, default: "todo"
      t.date :due_date
      t.timestamps
    end
    add_index :tasks, [:project_id, :status]
  end
end
