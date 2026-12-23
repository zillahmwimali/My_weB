class MusingsController < InertiaController
  # Renders app/frontend/pages/musings/index.tsx (Inertia infers "musings/index")
  def index
    render inertia: {}
  end
end
