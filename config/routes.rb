Rails.application.routes.draw do
  # Redirect to localhost from 127.0.0.1 to use same IP address with Vite server
  constraints(host: "127.0.0.1") do
    get "(*path)", to: redirect { |params, req| "#{req.protocol}localhost:#{req.port}/#{params[:path]}" }
  end
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # Render dynamic PWA files from app/views/pwa/* (remember to link manifest in application.html.erb)
  # get "manifest" => "rails/pwa#manifest", as: :pwa_manifest
  # get "service-worker" => "rails/pwa#service_worker", as: :pwa_service_worker

  # Public site. The URL names match the navigation, not the controller names.
  root "home#show"
  get "ni-mi-nakushow", to: "notes#index",   as: :notes
  get "music",          to: "music#show",    as: :music
  get "reads",          to: "books#index",   as: :books

  resources :hobbies, only: [ :index, :create ], path: "find-me-a-hobby"
  resource :letter, only: :show, path: "letter-to-future-me"
end
