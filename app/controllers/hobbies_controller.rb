class HobbiesController < InertiaController
  # Rails 8's built-in rate limiting: at most 5 suggestions per visitor (IP) per hour.
  rate_limit to: 5, within: 1.hour, only: :create,
             with: -> { redirect_to hobbies_path, alert: "That's a lot of hobbies! Try again in a little while." }

  def index
    hobbies = Hobby.publicly_visible

    render inertia: {
      reviewed: hobbies.reviewed.order(tried_on: :desc).map(&:public_attributes),
      trying: hobbies.trying.order(updated_at: :desc).map(&:public_attributes),
      queued: hobbies.queued.order(created_at: :asc).map(&:public_attributes)
    }
  end

  def create
    # Honeypot: a field real visitors never see. Bots fill every field, so if it
    # has a value we pretend all went well and quietly save nothing.
    return redirect_to(hobbies_path, notice: thanks) if params.dig(:hobby, :website).present?

    hobby = Hobby.new(hobby_params) # always starts as pending

    if hobby.save
      redirect_to hobbies_path, notice: thanks
    else
      redirect_to hobbies_path, inertia: { errors: hobby.errors }
    end
  end

  private

  # Only these three fields can come from a visitor. Status, review and rating
  # can't be set from the form, even by someone crafting their own request.
  def hobby_params
    params.expect(hobby: [ :name, :note, :suggested_by ])
  end

  def thanks
    "Thank you! I'll give it an honest go."
  end
end
