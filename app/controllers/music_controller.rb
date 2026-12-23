class MusicController < InertiaController
  # Renders app/frontend/pages/music/show.tsx (Inertia infers "music/show")
  def show
    render inertia: {}
  end
end
