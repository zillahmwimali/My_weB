class NotesController < InertiaController
  # Renders app/frontend/pages/notes/index.tsx (Inertia infers "notes/index")
  def index
    render inertia: {}
  end
end
