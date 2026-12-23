require "test_helper"

class LetterPageTest < ActionDispatch::IntegrationTest
  test "with no letter, the page says so" do
    get letter_path

    assert_inertia_component "letters/show"
    assert_nil inertia.props[:letter]
  end

  test "while sealed, the letter's text never reaches the browser" do
    travel_to Time.zone.local(2026, 12, 23, 10)
    Letter.create!(body: "A very secret sentence.", opens_on: Date.new(2027, 12, 23))

    get letter_path

    assert inertia.props[:letter][:sealed]
    assert_equal 365, inertia.props[:letter][:days_until_open]
    assert_not_includes response.body, "A very secret sentence."
  end

  test "on the opening day, the letter is revealed" do
    travel_to Time.zone.local(2026, 12, 23, 10)
    Letter.create!(body: "A very secret sentence.", opens_on: Date.new(2027, 12, 23))

    travel_to Time.zone.local(2027, 12, 23, 0, 1) # one minute past midnight, Nairobi
    get letter_path

    assert_not inertia.props[:letter][:sealed]
    assert_equal "A very secret sentence.", inertia.props[:letter][:body]
  end
end
