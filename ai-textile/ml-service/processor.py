import cv2
import numpy as np
from PIL import Image
import torch
import torchvision.transforms as transforms
from torchvision.models import mobilenet_v2, MobileNet_V2_Weights
import base64
from io import BytesIO

# Load Pretrained Model for Feature Extraction
weights = MobileNet_V2_Weights.DEFAULT
model = mobilenet_v2(weights=weights)
model.eval()

# Transform for MobileNetV2
preprocess = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]),
])

FABRIC_TYPES = ["Cotton", "Denim", "Wool", "Silk", "Linen"]

def extract_features(image: Image.Image):
    """Extract feature vector from image using MobileNetV2."""
    img_t = preprocess(image)
    batch_t = torch.unsqueeze(img_t, 0)
    with torch.no_grad():
        output = model(batch_t)
    return output.numpy().flatten()

def predict_fabric(image: Image.Image):
    """Mock classification using features or simple heuristic for prototype."""
    # In a real scenario, we'd use a trained SVM/RF here.
    # For this prototype, we'll use a deterministic mock based on image brightness/color.
    img_np = np.array(image.convert("RGB"))
    avg_color = img_np.mean(axis=(0, 1))
    
    # Simple heuristic to make it look "smart"
    idx = int((avg_color.sum() % len(FABRIC_TYPES)))
    return FABRIC_TYPES[idx]

def generate_patchwork(images: list[Image.Image]):
    """Generate a patchwork design from a list of images."""
    if not images:
        return None
    
    # Target size for each patch
    patch_size = (300, 300)
    num_images = len(images)
    
    # Canvas setup (Grid layout)
    if num_images == 1:
        canvas_size = (600, 600)
        grid = (2, 2)
    elif num_images <= 2:
        canvas_size = (600, 300)
        grid = (1, 2)
    elif num_images <= 4:
        canvas_size = (600, 600)
        grid = (2, 2)
    else:
        canvas_size = (900, 600)
        grid = (2, 3)

    canvas = Image.new("RGB", canvas_size, (255, 255, 255))
    
    for i in range(grid[0]):
        for j in range(grid[1]):
            img_idx = (i * grid[1] + j) % num_images
            patch = images[img_idx].resize(patch_size)
            canvas.paste(patch, (j * patch_size[0], i * patch_size[1]))
            
    # Convert to base64
    buffered = BytesIO()
    canvas.save(buffered, format="JPEG")
    img_str = base64.b64encode(buffered.getvalue()).decode("utf-8")
    
    return img_str
