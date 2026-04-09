# 🧠 Brain Stroke Detection System

A deep learning-based web application for automatic brain stroke detection from CT scan images using a hybrid architecture combining ResNet50 and SqueezeNet for accurate and efficient classification.

## 📌 Project Overview

Brain stroke is a critical medical condition that requires early diagnosis for effective treatment. This project proposes a hybrid deep learning model that analyzes CT scan images and predicts whether a stroke is present or not.

The system integrates:

- A deep learning model (ResNet50 + SqueezeNet)  
- A Flask-based backend  
- A web-based user interface  

## 🎯 Objectives

- Detect stroke from CT brain images  
- Improve prediction accuracy using hybrid architecture  
- Provide a user-friendly web interface  
- Enable fast and reliable medical image analysis  

## 🧠 Model Architecture

The system uses a hybrid model:

- ResNet50 → Feature Extraction  
- SqueezeNet (Fire Modules) → Feature Refinement  
- Dense Layers → Classification  

## 🔄 Workflow

Input CT Image → Preprocessing → ResNet50 → Fire Module →  
Global Average Pooling → Dense Layers → Output (Stroke / Normal)

## 📊 Performance

- Accuracy: ~98%  
- AUC Score: ~0.998  
- Low False Positives & Negatives  
- Strong generalization on test data  

## 📈 Evaluation Metrics

- Accuracy  
- Precision  
- Recall  
- F1-Score  
- ROC Curve  
- Confusion Matrix  

## 🖥️ Tech Stack

### 🔹 Backend
- Python  
- Flask  
- TensorFlow / Keras  

### 🔹 Frontend
- HTML, CSS, Bootstrap  
- JavaScript  

### 🔹 Tools
- Kaggle (GPU Training)  
- Jupyter Notebook  

## ⚙️ Training Configuration

- Epochs: 18  
- Batch Size: 16  
- Optimizer: Adam  
- Learning Rate: 0.001  
- Loss Function: Binary Cross-Entropy  

## 💻 Hardware Used

- Training Platform: Kaggle Cloud GPU  
- GPU: NVIDIA Tesla (T4/P100)  
- RAM: Cloud-based  
- Processor: Cloud-based environment  

## 📁 Project Structure

```
├── app.py
├── model/
│   └── brain_stroke_resnet50.keras
├── preprocessing/
│   └── image_processing.py
├── templates/
│   ├── index.html
│   ├── login.html
│   └── register.html
├── static/
│   ├── css/
│   └── js/
├── dataset/
└── README.md
```

## 🚀 Features

- Upload CT scan image  
- Real-time stroke prediction  
- User authentication (Login/Register)  
- Clean and responsive UI  
- Model integration with backend  

## 🧪 Testing

### Functional Testing
- Image upload validation  
- Prediction correctness  

### Integration Testing
- Frontend ↔ Backend communication  
- End-to-end workflow validation  

## ⚠️ Limitations

- Performance depends on dataset quality  
- Requires proper preprocessing  
- Limited scalability without optimization  
- Training is time-consuming for large datasets  

## 🔮 Future Scope

- Use larger real-time medical datasets  
- Deploy as mobile/web application  
- Integrate with hospital systems  
- Add real-time patient monitoring  
- Improve model with advanced architectures  

## 📌 Conclusion

The project successfully demonstrates an AI-based system for brain stroke detection using CT images. The hybrid model provides high accuracy and efficiency, making it suitable for assisting medical diagnosis and improving healthcare outcomes.
