from fastapi import APIRouter
from app.utils.response import success_response
import random

router = APIRouter()

# Mock market prices generator
def generate_mock_prices():
    crops = [
        "Rice (Paddy)", "Wheat", "Cotton", "Maize", "Sugarcane", 
        "Tomato", "Potato", "Onion", "Mustard", "Soyabean", 
        "Jute", "Bajra (Pearl Millet)", "Jowar (Sorghum)", 
        "Ragi (Finger Millet)", "Tur (Arhar)", "Gram (Chana)",
        "Moong", "Urad", "Groundnut", "Sunflower", "Sesamum",
        "Nigerseed", "Barley", "Lentil (Masur)", "Chillies",
        "Turmeric", "Coriander", "Garlic", "Ginger"
    ]
    prices = []
    for crop in crops:
        prices.append({
            "crop": crop,
            "min_price": random.randint(1500, 2000),
            "max_price": random.randint(2100, 3000),
            "modal_price": random.randint(1800, 2500),
            "market": random.choice(["Guntur", "Khammam", "Nizamabad", "Warangal"]),
            "date_reported": "2024-03-15"
        })
    return prices

@router.get("/")
async def get_market_prices(crop: str = None, market: str = None):
    prices = generate_mock_prices()
    
    if crop:
        prices = [p for p in prices if p["crop"].lower() == crop.lower()]
    if market:
        prices = [p for p in prices if p["market"].lower() == market.lower()]
        
    return success_response(data=prices)
