import json
import redis
from django.db import connection
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.conf import settings
from .models import Notification
from .tasks import deliver_notification

def health(_request):
    try:
        with connection.cursor() as cursor: cursor.execute("SELECT 1")
        redis.Redis.from_url(settings.REDIS_URL, socket_connect_timeout=2).ping()
        return JsonResponse({"status":"ok", "database":"connected", "redis":"connected"})
    except Exception:
        return JsonResponse({"status":"unavailable", "database":"or redis unavailable"}, status=503)

def serialize(item):
    return {"id":item.id, "recipient":item.recipient, "message":item.message, "status":item.status, "created_at":item.created_at.isoformat(), "sent_at":item.sent_at.isoformat() if item.sent_at else None}

@csrf_exempt
def notifications(request, notification_id=None):
    if request.method == "GET":
        if notification_id is not None:
            item = Notification.objects.filter(pk=notification_id).first()
            return JsonResponse({"error":"Notification not found"}, status=404) if not item else JsonResponse(serialize(item))
        return JsonResponse([serialize(item) for item in Notification.objects.all()], safe=False)
    if request.method == "POST" and notification_id is None:
        try: data = json.loads(request.body or b"{}")
        except (json.JSONDecodeError, UnicodeDecodeError): return JsonResponse({"error":"Invalid JSON"}, status=400)
        recipient = data.get("recipient", "").strip() if isinstance(data.get("recipient"), str) else ""
        message = data.get("message", "").strip() if isinstance(data.get("message"), str) else ""
        if "@" not in recipient or len(recipient) > 254: return JsonResponse({"error":"A valid recipient email is required"}, status=400)
        if not message or len(message) > 4000: return JsonResponse({"error":"Message must contain 1 to 4000 characters"}, status=400)
        item = Notification.objects.create(recipient=recipient, message=message)
        try: deliver_notification.delay(item.id)
        except Exception: return JsonResponse({"error":"Could not enqueue notification"}, status=503)
        return JsonResponse(serialize(item), status=202)
    return JsonResponse({"error":"Method not allowed"}, status=405)
