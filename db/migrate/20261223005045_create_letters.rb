class CreateLetters < ActiveRecord::Migration[8.1]
  def change
    create_table :letters do |t|
      t.text :body, null: false
      t.date :opens_on, null: false

      t.timestamps # created_at doubles as the day the letter was sealed
    end
  end
end
