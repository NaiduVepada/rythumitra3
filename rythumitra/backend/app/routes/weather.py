import os
import httpx
from fastapi import APIRouter, HTTPException, Depends
from app.utils.response import success_response, error_response
from app.utils.deps import get_current_user

router = APIRouter()
OPENWEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY", "")

@router.get("/")
async def get_weather(city: str, current_user = Depends(get_current_user)):
    if not OPENWEATHER_API_KEY:
        # Return mock data if API key is not configured
        return success_response(data={
            "city": city,
            "temperature": 28.5,
            "humidity": 65,
            "condition": "Clear Sky",
            "description": "Mock Data - configure OPENWEATHER_API_KEY in .env"
        })
        
    url = f"http://api.openweathermap.org/data/2.5/weather?q={city}&appid={OPENWEATHER_API_KEY}&units=metric"
    
    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(url)
            if response.status_code != 200:
                # Return 200 with error details instead of propagating external API status code
                # This prevents frontend from treating external API errors as auth failures
                return success_response(
                    data=None,
                    message=f"Weather Service Unavailable",
                    status_code=200
                )
                
            data = response.json()
            weather_data = {
                "city": data.get("name"),
                "temperature": data["main"]["temp"],
                "humidity": data["main"]["humidity"],
                "condition": data["weather"][0]["main"],
                "description": data["weather"][0]["description"]
            }
            return success_response(data=weather_data)
        except Exception as e:
            # Return 200 with error details for graceful client-side handling
            return success_response(
                data=None,
                message="Could not fetch weather data",
                status_code=200
            )
