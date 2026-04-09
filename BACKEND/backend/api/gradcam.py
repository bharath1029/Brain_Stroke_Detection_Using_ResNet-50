import tensorflow as tf
import numpy as np
import cv2
import os


def generate_gradcam(
    model,
    input_tensor,
    original_image,
    save_dir,
    filename
):
    # 1️⃣ Find last conv layer
    last_conv_layer = None
    for layer in reversed(model.layers):
        if len(layer.output.shape) == 4:
            last_conv_layer = layer
            break

    if last_conv_layer is None:
        raise ValueError("No convolutional layer found.")

    # 2️⃣ Grad-CAM model
    grad_model = tf.keras.models.Model(
        inputs=model.inputs,
        outputs=[last_conv_layer.output, model.output]
    )

    # 3️⃣ Forward + gradients
    with tf.GradientTape() as tape:
        conv_outputs, predictions = grad_model(input_tensor)

        if isinstance(predictions, list):
            predictions = predictions[0]

        loss = predictions[:, 0]

    grads = tape.gradient(loss, conv_outputs)

    if grads is None:
        raise ValueError("Gradients are None. Cannot compute Grad-CAM.")

    # 4️⃣ Pool gradients
    pooled_grads = tf.reduce_mean(grads, axis=(0, 1, 2))

    conv_outputs = conv_outputs[0]

    # 5️⃣ Compute heatmap
    heatmap = tf.reduce_sum(conv_outputs * pooled_grads, axis=-1)

    heatmap = np.maximum(heatmap, 0)
    if np.max(heatmap) != 0:
        heatmap /= np.max(heatmap)

    # 6️⃣ Resize + colorize
    heatmap = cv2.resize(heatmap, (224, 224))

    heatmap = np.uint8(255 * heatmap)
    heatmap = cv2.applyColorMap(heatmap, cv2.COLORMAP_JET)

    # 7️⃣ Overlay
    overlay = cv2.addWeighted(original_image, 0.6, heatmap, 0.4, 0)

    # 8️⃣ Save
    os.makedirs(save_dir, exist_ok=True)
    path = os.path.join(save_dir, filename)
    cv2.imwrite(path, overlay)

    return filename
