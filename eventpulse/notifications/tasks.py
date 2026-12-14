from celery import shared_task
from django.utils import timezone
from .models import Notification
@shared_task(name="notifications.deliver_notification")
def deliver_notification(notification_id):
    notification = Notification.objects.get(pk=notification_id)
    if notification.status != "sent":
        notification.status = "sent"
        notification.sent_at = timezone.now()
        notification.save(update_fields=["status", "sent_at"])
    return notification.id
