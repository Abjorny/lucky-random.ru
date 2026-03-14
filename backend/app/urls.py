from django.urls import path
import app.views as views

urlpatterns = [
    path("number/", views.GenerateNumberView.as_view(), name = "number"),
    path("nrand/", views.NrandView.as_view(), name = "number"),
    path("nrandv2/", views.NrandV2View.as_view(), name = "number"),
    path("nrand-no-repeats/", views.NrandNoRepeatView.as_view(), name = "number"),
    path("vkrand/", views.VkrandView.as_view(), name = "vkrand"),
    path("listrand/", views.IistrandView.as_view(), name = "vkrand"),
    path("prand/", views.PrandView.as_view(), name = "prand"),
    path("mrand/", views.MrandView.as_view(), name = "mrand"),
    path("facts/", views.FactsView.as_view(), name = "facts"),
    path("login/", views.LoginView.as_view(), name = "login"),
    path("modules/nrand/api.php", views.RandomNumbersAPIView.as_view()),
    path("modules/nrand/api2.php", views.RandomNumbersAPI2View.as_view()),
    path("modules/nrandsteps/api.php", views.RandomStepsAPIView.as_view()),
    path("", views.IndexView.as_view(), name = "index"),
    
]
