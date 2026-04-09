from django.urls import path
from .views import register, predict_stroke, get_history, dashboard_stats

urlpatterns = [
    path("register/", register),
    path("predict/", predict_stroke),
    path("history/", get_history),
    path("dashboard/", dashboard_stats),
]