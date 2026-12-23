class Hobby < ApplicationRecord
  # The life of a suggestion:
  #   pending  - just sent by a visitor; hidden until Z approves it
  #   queued   - approved, waiting its turn ("up next")
  #   trying   - Z is trying it right now
  #   reviewed - tried, with an honest review
  #   declined - not going on the list; never shown
  enum :status, {
    pending: "pending",
    queued: "queued",
    trying: "trying",
    reviewed: "reviewed",
    declined: "declined"
  }, default: :pending, validate: true

  # Statuses visitors are allowed to see
  PUBLIC_STATUSES = %w[queued trying reviewed].freeze

  scope :publicly_visible, -> { where(status: PUBLIC_STATUSES) }

  normalizes :name, :suggested_by, with: ->(value) { value.squish.presence }
  normalizes :note, with: ->(value) { value.strip.presence }

  validates :name, presence: true, length: { maximum: 80 }
  validates :note, length: { maximum: 500 }
  validates :suggested_by, length: { maximum: 60 }

  validates :rating, numericality: { only_integer: true, in: 1..5 }, allow_nil: true
  with_options if: :reviewed? do
    validates :review, presence: true
    validates :tried_on, presence: true
  end

  # The fields a visitor may see. Props are public (they are written into the
  # page's HTML), so this is an explicit allow-list rather than as_json.
  def public_attributes
    {
      id: id,
      name: name,
      note: note,
      suggested_by: suggested_by,
      status: status,
      review: (review if reviewed?),
      rating: (rating if reviewed?),
      tried_on: (tried_on&.iso8601 if reviewed?)
    }
  end
end
