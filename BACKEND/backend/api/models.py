from django.db import models
from django.contrib.auth.models import User

class Prediction(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True)

    label = models.CharField(max_length=20)
    confidence = models.FloatField()

    image = models.ImageField(upload_to="uploads/")
    gradcam = models.ImageField(upload_to="gradcam/")

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.label