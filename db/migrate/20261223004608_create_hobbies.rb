class CreateHobbies < ActiveRecord::Migration[8.1]
  def change
    create_table :hobbies do |t|
      # What visitors fill in
      t.string :name, null: false
      t.text :note
      t.string :suggested_by

      # Where it is in Z's queue: pending → queued → trying → reviewed (or declined)
      t.string :status, null: false, default: "pending"

      # What Z fills in after trying it
      t.text :review
      t.integer :rating
      t.date :tried_on

      t.timestamps
    end

    add_index :hobbies, :status
  end
end
