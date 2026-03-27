import sys
import os

# Add root folder so Python finds ai-models/
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../")))

from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from app.utils.response import success_response, error_response
from app.utils.deps import get_current_user
from ai_models.disease_model import disease_model

router = APIRouter()

@router.post("/predict")
async def predict_disease(
    file: UploadFile = File(...),
    current_user = Depends(get_current_user)
):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File provided is not an image.")
        
    try:
        contents = await file.read()
        prediction = await disease_model.predict(contents)
        return success_response(data=prediction, message="Disease analysis complete.")
    except Exception as e:
        return error_response(f"Could not analyze image: {str(e)}", status_code=500)
