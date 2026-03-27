from fastapi import APIRouter, Depends
from bson import ObjectId
from app.database.connection import get_db
from app.utils.response import success_response
from app.utils.deps import get_current_user
from datetime import datetime

router = APIRouter()

@router.get("")
async def get_notifications(current_user=Depends(get_current_user), db=Depends(get_db)):
    notifications_cursor = db["notifications"].find({"user_id": current_user.id}).sort("created_at", -1)
    notifications = await notifications_cursor.to_list(length=50)
    for n in notifications:
        n["id"] = str(n["_id"])
        del n["_id"]
    return success_response(data=notifications)

@router.put("/{notification_id}/read")
async def mark_as_read(notification_id: str, current_user=Depends(get_current_user), db=Depends(get_db)):
    await db["notifications"].update_one(
        {"_id": ObjectId(notification_id), "user_id": current_user.id},
        {"$set": {"read": True}}
    )
    return success_response(message="Notification marked as read")

@router.put("/read-all")
async def mark_all_read(current_user=Depends(get_current_user), db=Depends(get_db)):
    await db["notifications"].update_many(
        {"user_id": current_user.id, "read": False},
        {"$set": {"read": True}}
    )
    return success_response(message="All notifications marked as read")

@router.post("/generate-sample")
async def generate_sample_notifications(current_user=Depends(get_current_user), db=Depends(get_db)):
    """Generate sample notifications for the user"""
    samples = [
        {"title": "🌧️ Weather Alert", "message": "Heavy rainfall expected in your region tomorrow. Secure your harvest and cover crops.", "type": "weather"},
        {"title": "📈 Price Update", "message": "Rice prices at Guntur mandi have increased by 8% this week. Good time to sell.", "type": "market"},
        {"title": "🌱 Crop Advisory", "message": "Based on your location, it's a good time to sow Rabi crops. Prepare your fields.", "type": "crop"},
        {"title": "🏛️ New Scheme Alert", "message": "PM-KISAN next installment of ₹2000 will be credited on April 1st, 2024.", "type": "scheme"},
    ]
    for s in samples:
        s["user_id"] = current_user.id
        s["read"] = False
        s["created_at"] = datetime.utcnow()
    await db["notifications"].insert_many(samples)
    return success_response(message="Sample notifications created")
