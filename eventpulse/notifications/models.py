from django.db import models
class Notification(models.Model):
    STATUS_CHOICES = [("queued", "Queued"), ("sent", "Sent")]
    recipient = models.EmailField(max_length=254)
    message = models.TextField(max_length=4000)
    status = models.CharField(max_length=12, choices=STATUS_CHOICES, default="queued", db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)
    sent_at = models.DateTimeField(null=True, blank=True)
    class Meta:
        ordering = ["-created_at"]
