from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.blob_service import upload_file

router = APIRouter(prefix="/upload", tags=["Upload (Blob Storage)"])

@router.post("/")
async def upload_media(file: UploadFile = File(...)):
    
    allowed_types = ["image/jpeg", "image/png", "video/mp4"]

    if file.content_type not in allowed_types:
        raise HTTPException(status_code=400, detail="Invalid file type")

    url = upload_file(file)

    return {
        "message": "Upload successful",
        "url": url
    }
