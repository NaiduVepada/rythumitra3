import sys
import os

# Add root folder so Python finds ai-models/
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../")))

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from app.utils.response import success_response
from app.utils.deps import get_current_user
from ai_models.crop_model import crop_model

router = APIRouter()

class AdvisoryRequest(BaseModel):
    soil_type: str
    season: str
    location: str

@router.post("/")
async def get_crop_advisory(request: AdvisoryRequest, current_user = Depends(get_current_user)):
    prediction = await crop_model.predict(
        soil_type=request.soil_type,
        season=request.season,
        location=request.location
    )
    return success_response(data=prediction, message="Crop recommendation generated successfully.")
