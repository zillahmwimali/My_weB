require "test_helper"

class HobbiesTest < ActionDispatch::IntegrationTest
  test "the page shows approved hobbies and never pending or declined ones" do
    get hobbies_path

    assert_inertia_component "hobbies/index"
    assert_equal [ "Pottery" ], inertia.props[:reviewed].map { |h| h[:name] }
    assert_equal [ "Chess" ], inertia.props[:trying].map { |h| h[:name] }
    assert_equal [ "Birdwatching" ], inertia.props[:queued].map { |h| h[:name] }

    page_html = response.body
    assert_not_includes page_html, "Buy cheap watches"
    assert_not_includes page_html, "Skydiving"
  end

  test "a visitor's suggestion is saved as pending, then hidden until approved" do
    assert_difference -> { Hobby.pending.count }, 1 do
      post hobbies_path, params: { hobby: { name: "Rock climbing", note: "Go high", suggested_by: "Wanjiru" } }
    end

    assert_redirected_to hobbies_path
    follow_redirect!
    assert_equal "Thank you! I'll give it an honest go.", inertia.flash[:notice]
    assert_not_includes inertia.props[:queued].map { |h| h[:name] }, "Rock climbing"
  end

  test "a visitor can't set the status, review or rating" do
    post hobbies_path, params: { hobby: { name: "Juggling", status: "reviewed", review: "Fake", rating: 5 } }

    hobby = Hobby.find_by!(name: "Juggling")
    assert_predicate hobby, :pending?
    assert_nil hobby.review
    assert_nil hobby.rating
  end

  test "a blank suggestion comes back with an error and saves nothing" do
    assert_no_difference -> { Hobby.count } do
      post hobbies_path, params: { hobby: { name: "" } }
    end

    follow_redirect!
    assert_predicate inertia.props[:errors], :present?
  end

  test "the honeypot quietly drops bot submissions" do
    assert_no_difference -> { Hobby.count } do
      post hobbies_path, params: { hobby: { name: "Spam", website: "http://spam.example" } }
    end

    assert_redirected_to hobbies_path
  end
end
