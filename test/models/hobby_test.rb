require "test_helper"

class HobbyTest < ActiveSupport::TestCase
  test "a new suggestion starts as pending" do
    assert_predicate Hobby.new(name: "Knitting"), :pending?
  end

  test "requires a name, and keeps it under 80 characters" do
    assert_not Hobby.new(name: "  ").valid?
    assert_not Hobby.new(name: "x" * 81).valid?
    assert Hobby.new(name: "Knitting").valid?
  end

  test "tidies whitespace and blank optional fields" do
    hobby = Hobby.new(name: "  rock   climbing ", suggested_by: "   ", note: "  ")

    assert_equal "rock climbing", hobby.name
    assert_nil hobby.suggested_by
    assert_nil hobby.note
  end

  test "a reviewed hobby needs a review and the date it was tried" do
    hobby = Hobby.new(name: "Knitting", status: :reviewed)

    assert_not hobby.valid?
    assert_includes hobby.errors.attribute_names, :review
    assert_includes hobby.errors.attribute_names, :tried_on
  end

  test "rating must be between 1 and 5" do
    assert_not Hobby.new(name: "Knitting", rating: 6).valid?
    assert_not Hobby.new(name: "Knitting", rating: 0).valid?
    assert Hobby.new(name: "Knitting", rating: 5).valid?
  end

  test "an unknown status is a validation error, not a crash" do
    assert_not Hobby.new(name: "Knitting", status: "famous").valid?
  end

  test "only queued, trying and reviewed hobbies are publicly visible" do
    assert_equal %w[Birdwatching Chess Pottery], Hobby.publicly_visible.pluck(:name).sort
  end

  test "public attributes leave out the review until it is reviewed" do
    hobby = Hobby.new(name: "Knitting", status: :trying, review: "draft thoughts", rating: 2)

    assert_nil hobby.public_attributes[:review]
    assert_nil hobby.public_attributes[:rating]
  end
end
