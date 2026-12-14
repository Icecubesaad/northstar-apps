Rails.application.routes.draw do
  get "/health", to: "health#show"
  resources :projects do
    resources :tasks, shallow: true
  end
end
