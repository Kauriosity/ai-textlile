from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List
from PIL import Image
from io import BytesIO
import processor
import uvicorn

app = FastAPI(title="AI Textile ML Service")

# CORS (for frontend connection)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"status": "ML Service is Online"}

@app.post("/process")
async def process_images(
    files: List[UploadFile] = File(...),
    garment_type: str = Form(...)
):
    # 🔴 Basic validation
    if not files or len(files) == 0:
        raise HTTPException(status_code=400, detail="No files uploaded")

    results = []
    images = []

    for file in files:
        try:
            contents = await file.read()

            # Convert to image
            image = Image.open(BytesIO(contents)).convert("RGB")
            images.append(image)

            # Predict fabric
            prediction = processor.predict_fabric(image)

            results.append({
                "filename": file.filename,
                "prediction": prediction
            })

        except Exception as e:
            raise HTTPException(
                status_code=400,
                detail=f"Error processing file {file.filename}: {str(e)}"
            )

    # 🔴 Generate patchwork safely
    try:
        generated_design = processor.generate_patchwork(images)
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error generating design: {str(e)}"
        )

    return {
        "garment_type": garment_type,
        "predictions": results,
        "generated_image": generated_design  # must be base64 string
    }


if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)