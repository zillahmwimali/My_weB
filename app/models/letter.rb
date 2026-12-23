class Letter < ApplicationRecord
  # Once sealed, a letter can't be changed: assigning to these after the record
  # is saved raises ActiveRecord::ReadonlyAttributeError.
  attr_readonly :body, :opens_on

  validates :body, presence: true
  validates :opens_on, presence: true
  validate :opens_in_the_future, on: :create

  # The letter on display is the most recently sealed one.
  def self.current
    order(created_at: :desc).first
  end

  def sealed_on
    created_at.to_date
  end

  def sealed?(today = Date.current)
    today < opens_on
  end

  def days_until_open(today = Date.current)
    [ (opens_on - today).to_i, 0 ].max
  end

  # What the page may see. While sealed, the body is left out entirely:
  # props are written into the page's HTML, so hiding it in React would not
  # keep it secret.
  def public_attributes(today = Date.current)
    attributes = {
      sealed: sealed?(today),
      sealed_on: sealed_on.iso8601,
      opens_on: opens_on.iso8601,
      days_until_open: days_until_open(today)
    }
    attributes[:body] = body unless sealed?(today)
    attributes
  end

  private

  def opens_in_the_future
    return if opens_on.blank?

    errors.add(:opens_on, "must be after today") unless opens_on > Date.current
  end
end
