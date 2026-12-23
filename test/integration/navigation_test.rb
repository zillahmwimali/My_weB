require "test_helper"

class NavigationTest < ActionDispatch::IntegrationTest
  # Each public URL should render its Inertia page component.
  {
    "/"        => "home/show",
    "/ni-mi-nakushow" => "notes/index",
    "/music"   => "music/show",
    "/reads"   => "books/index"
  }.each do |path, component|
    test "#{path} renders #{component}" do
      get path

      assert_response :success
      assert_inertia_component component
    end
  end

  test "an Inertia visit gets JSON, not a full HTML page" do
    # This is what happens when you click a <Link>: the X-Inertia header asks
    # Rails for just the page object (component + props), not the HTML shell.
    get "/music", headers: { "X-Inertia" => "true", "X-Inertia-Version" => InertiaRails.configuration.version.to_s }

    assert_response :success
    assert_equal "true", response.headers["X-Inertia"]
    assert_equal "music/show", response.parsed_body["component"]
  end
end
