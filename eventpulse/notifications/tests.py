from unittest.mock import patch
from django.test import TestCase
from .models import Notification
from .tasks import deliver_notification
class NotificationFlowTests(TestCase):
    @patch("notifications.views.deliver_notification.delay")
    def test_enqueue_persists_queued_notification(self, enqueue):
        response = self.client.post("/api/notifications", data='{"recipient":"demo@example.test","message":"Your report is ready"}', content_type="application/json")
        self.assertEqual(response.status_code, 202)
        self.assertEqual(response.json()["status"], "queued")
        enqueue.assert_called_once_with(response.json()["id"])
        self.assertEqual(Notification.objects.get().status, "queued")
    def test_worker_marks_notification_sent(self):
        item = Notification.objects.create(recipient="demo@example.test", message="Synthetic test")
        deliver_notification(item.id)
        item.refresh_from_db()
        self.assertEqual(item.status, "sent")
        self.assertIsNotNone(item.sent_at)
    def test_rejects_invalid_input(self):
        response = self.client.post("/api/notifications", data='{"recipient":"invalid","message":"x"}', content_type="application/json")
        self.assertEqual(response.status_code, 400)
