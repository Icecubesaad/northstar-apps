from django.db import migrations, models
class Migration(migrations.Migration):
    initial = True
    dependencies = []
    operations = [migrations.CreateModel(name="Notification", fields=[("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")), ("recipient", models.EmailField(max_length=254)), ("message", models.TextField(max_length=4000)), ("status", models.CharField(choices=[("queued", "Queued"), ("sent", "Sent")], db_index=True, default="queued", max_length=12)), ("created_at", models.DateTimeField(auto_now_add=True)), ("sent_at", models.DateTimeField(blank=True, null=True))], options={"ordering": ["-created_at"]})]
