from pydantic import BaseModel
from typing import List, Optional

class CropAdvisoryRequest(BaseModel):
    soil_type: str
    season: str
    location: str

class CropRecommendation(BaseModel):
    crop: str
    suitability: str
    notes: str

class CropAdvisoryResponse(BaseModel):
    recommended_crop: str
    confidence: float
    notes: str
    alternatives: Optional[List[str]] = []
