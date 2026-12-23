require "test_helper"

class LetterTest < ActiveSupport::TestCase
  setup do
    travel_to Time.zone.local(2026, 12, 23, 10)
    @letter = Letter.create!(body: "Dear future me, did you find the hobby?", opens_on: Date.new(2027, 12, 23))
  end

  test "is sealed until the opening day, then open" do
    assert @letter.sealed?(Date.new(2027, 12, 22))
    assert_not @letter.sealed?(Date.new(2027, 12, 23))
  end

  test "counts the days until it opens, never below zero" do
    assert_equal 365, @letter.days_until_open
    assert_equal 0, @letter.days_until_open(Date.new(2028, 1, 1))
  end

  test "public attributes leave out the body while sealed" do
    assert_not @letter.public_attributes.key?(:body)
    assert_equal "Dear future me, did you find the hobby?",
                 @letter.public_attributes(Date.new(2027, 12, 23))[:body]
  end

  test "can't be edited once sealed" do
    assert_raises(ActiveRecord::ReadonlyAttributeError) { @letter.update(body: "Changed my mind") }
    assert_raises(ActiveRecord::ReadonlyAttributeError) { @letter.update(opens_on: Date.new(2026, 12, 24)) }
  end

  test "must open after today" do
    assert_not Letter.new(body: "Hi", opens_on: Date.current).valid?
    assert_not Letter.new(body: "Hi", opens_on: Date.yesterday).valid?
  end

  test "needs a body" do
    assert_not Letter.new(body: "  ", opens_on: 1.year.from_now.to_date).valid?
  end
end
