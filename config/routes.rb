Rails.application.routes.draw do
  constraints(host: "127.0.0.1") do
    get "(*path)", to: redirect { |params, req| "#{req.protocol}localhost:#{req.port}/#{params[:path]}" }
  end

  get "up" => "rails/health#show", as: :rails_health_check

  root "home#show"
  get "ni-mi-nakushow", to: "notes#index",   as: :notes
  get "music",          to: "music#show",    as: :music
  get "reads",          to: "books#index",   as: :books

  resources :hobbies, only: [ :index, :create ], path: "find-me-a-hobby"
  resource :letter, only: :show, path: "letter-to-future-me"
end
