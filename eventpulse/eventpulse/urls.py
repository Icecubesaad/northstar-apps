from django.urls import path
from notifications.views import health, notifications
urlpatterns = [path("api/health", health), path("api/notifications", notifications), path("api/notifications/<int:notification_id>", notifications)]
