class CreateHobbies < ActiveRecord::Migration[8.1]
  def change
    create_table :hobbies do |t|
      t.string :name, null: false
      t.text :note
      t.string :suggested_by

      t.string :status, null: false, default: "pending"

      t.text :review
      t.integer :rating
      t.date :tried_on

      t.timestamps
    end

    add_index :hobbies, :status
  end
end
