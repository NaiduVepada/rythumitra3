import os
import httpx
from dotenv import load_dotenv

load_dotenv()

class CropRecommendationModel:
    def __init__(self):
        self.api_key = os.getenv("NVIDIA_API_KEY")
        self.base_url = "https://integrate.api.nvidia.com/v1/chat/completions"
        
    async def predict(self, soil_type: str, season: str, location: str):
        """
        Uses NVIDIA NIM (Llama-3-70B) to provide crop recommendations.
        """
        if not self.api_key:
            return {
                "recommended_crop": "Config Error",
                "confidence": 0.0,
                "notes": "NVIDIA API Key missing in .env"
            }

        payload = {
            "model": "meta/llama-3.1-70b-instruct",
            "messages": [
                {
                    "role": "system",
                    "content": "You are an expert agriculture consultant. Provide crop recommendations based on soil, season, and location. Return in JSON format: {'recommended_crop': 'name', 'confidence': 0.9, 'notes': 'brief advice'}"
                },
                {
                    "role": "user",
                    "content": f"Soil Type: {soil_type}, Season: {season}, Location: {location}."
                }
            ],
            "max_tokens": 256,
            "temperature": 0.3,
            "response_format": {"type": "json_object"}
        }

        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }

        async with httpx.AsyncClient() as client:
            try:
                response = await client.post(self.base_url, headers=headers, json=payload, timeout=20.0)
                response.raise_for_status()
                result = response.json()
                import json
                content = result['choices'][0]['message']['content']
                return json.loads(content)
            except Exception as e:
                return {
                    "recommended_crop": "Millets",
                    "confidence": 0.5,
                    "notes": f"Fallback due to error: {str(e)}"
                }

crop_model = CropRecommendationModel()
