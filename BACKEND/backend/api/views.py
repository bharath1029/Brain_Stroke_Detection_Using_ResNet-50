import os
import uuid
import numpy as np
import cv2

from django.contrib.auth.models import User
from django.conf import settings

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image

from .models import Prediction
from .gradcam import generate_gradcam

# =====================
# Load Model
# =====================

MODEL_PATH = os.path.join(settings.BASE_DIR, "model", "brain_stroke_resnet50.keras")
model = load_model(MODEL_PATH)

IMG_SIZE = 224


def preprocess(img_path):
    img = image.load_img(img_path, target_size=(IMG_SIZE, IMG_SIZE))
    img = image.img_to_array(img)
    img = img / 255.0
    return np.expand_dims(img, axis=0)


# =====================
# Register
# =====================

@api_view(["POST"])
def register(request):

    username = request.data.get("username")
    password = request.data.get("password")

    if User.objects.filter(username=username).exists():
        return Response({"error": "User already exists"}, status=400)

    User.objects.create_user(username=username, password=password)

    return Response({"message": "User created"})


# =====================
# Predict
# =====================

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def predict_stroke(request):

    if "image" not in request.FILES:
        return Response({"error": "No image uploaded"}, status=400)

    uploaded_file = request.FILES["image"]

    upload_dir = os.path.join(settings.MEDIA_ROOT, "uploads")
    os.makedirs(upload_dir, exist_ok=True)

    filename = f"{uuid.uuid4()}.png"
    image_path = os.path.join(upload_dir, filename)

    with open(image_path, "wb+") as f:
        for chunk in uploaded_file.chunks():
            f.write(chunk)

    input_tensor = preprocess(image_path)

    confidence = float(model.predict(input_tensor)[0][0])
    label = "Stroke" if confidence >= 0.5 else "No Stroke"

    # GradCAM
    original = cv2.imread(image_path)
    original = cv2.resize(original, (IMG_SIZE, IMG_SIZE))

    gradcam_dir = os.path.join(settings.MEDIA_ROOT, "gradcam")
    os.makedirs(gradcam_dir, exist_ok=True)

    gradcam_filename = f"{uuid.uuid4()}.png"

    generate_gradcam(
        model=model,
        input_tensor=input_tensor,
        original_image=original,
        save_dir=gradcam_dir,
        filename=gradcam_filename,
    )

    prediction = Prediction.objects.create(
        user=request.user,   # ✅ IMPORTANT
        label=label,
        confidence=confidence,
        image=f"uploads/{filename}",
        gradcam=f"gradcam/{gradcam_filename}",
    )

    return Response({
        "label": label,
        "confidence": round(confidence * 100, 2),
        "heatmap_url": request.build_absolute_uri(prediction.gradcam.url),
    })


# =====================
# HISTORY API
# =====================

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_history(request):

    predictions = Prediction.objects.filter(user=request.user).order_by("-created_at")

    data = []

    for p in predictions:
        data.append({
            "label": p.label,
            "confidence": round(p.confidence * 100, 2),
            "gradcam": request.build_absolute_uri(p.gradcam.url),
            "created_at": p.created_at.strftime("%Y-%m-%d %H:%M"),
        })

    return Response(data)

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def dashboard_stats(request):

    predictions = Prediction.objects.filter(user=request.user)

    total = predictions.count()
    stroke = predictions.filter(label="Stroke").count()
    normal = predictions.filter(label="No Stroke").count()

    return Response({
        "total": total,
        "stroke": stroke,
        "normal": normal
    })