# AI-Assisted Textile Waste Upcycling Designer (Prototype)

This project is a production-style prototype designed to help upcycle textile waste into new designer patterns using Machine Learning. It features a Three-Tier Architecture: Next.js Frontend, Express Backend, and a FastAPI-based ML Microservice.

## 🚀 System Architecture

```mermaid
graph TD
    A[Next.js Frontend] -->|REST API /upload| B[Express Backend]
    B -->|Proxy /process| C[FastAPI ML Service]
    C -->|MobileNetV2 Features| D[Classification & Design Gen]
    D -->|Predictions + Img| B
    B -->|JSON Response| A
```

## 🛠 Tech Stack

- **Frontend:** Next.js 14+, Tailwind CSS, Axios
- **Backend:** Node.js, Express, Multer, Axios
- **ML Service:** FastAPI, PyTorch (MobileNetV2), PIL, OpenCV, NumPy

---

## 🏗 Setup & Installation

### 1. ML Microservice (FastAPI)
```bash
cd ml-service
pip install -r requirements.txt
python main.py
```
*Runs on http://localhost:8000*

### 2. Backend API (Express)
```bash
cd backend
npm install
npm start
```
*Runs on http://localhost:5000*

### 3. Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```
*Runs on http://localhost:3000*

---

## 📂 Project Structure

- **`ml-service/`**: Python FastAPI service for image processing and ML logic.
  - `processor.py`: Feature extraction using MobileNetV2 and Patchwork generation logic.
- **`backend/`**: Express server following layered architecture.
  - `controllers/`: Handles API requests.
  - `services/`: Business logic and external service integration.
  - `routes/`: Endpoint definitions.
- **`frontend/`**: Modular Next.js application.
  - `components/`: Reusable UI components (UploadForm, ResultCard).

---

## 🧪 API Flow Explanation

1. **Upload Phase:** User uploads 1-5 textile images and selects a garment type.
2. **Validation:** Express backend validates input and handles file buffering via Multer.
3. **ML Pipeline:**
   - FastAPI receives images.
   - Images are resized to 224x224 and normalized.
   - MobileNetV2 extracts latent feature vectors.
   - A mock classifier predicts fabric type (Cotton, Denim, etc.).
   - PIL generates a structured patchwork design based on input textures.
4. **Response:** Backend sends a JSON payload containing predictions and a base64 encoded design image back to the frontend.

---

## 👨‍💻 Engineering Standards

- **Clean Architecture:** Decoupled ML and API layers.
- **Error Handling:** Centralized Express error middleware.
- **Reusable UI:** Atomic component design in Next.js.
- **Production Readiness:** Environment variables, proper logging (Morgan), and file cleanup mechanisms.
