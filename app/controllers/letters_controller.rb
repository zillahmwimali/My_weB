class LettersController < InertiaController
  def show
    render inertia: { letter: Letter.current&.public_attributes }
  end
end
