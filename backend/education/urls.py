from django.urls import path

from .views import ApplicationCreateView, OverviewView


urlpatterns = [
    path("overview/", OverviewView.as_view(), name="overview"),
    path("applications/", ApplicationCreateView.as_view(), name="applications"),
]
