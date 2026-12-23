class HomeController < InertiaController
  # Renders app/frontend/pages/home/show.tsx (Inertia infers "home/show")
  def show
    render inertia: {}
  end
end
