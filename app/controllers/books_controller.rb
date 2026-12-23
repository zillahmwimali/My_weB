class BooksController < InertiaController
  # Renders app/frontend/pages/books/index.tsx (Inertia infers "books/index")
  def index
    render inertia: {}
  end
end
