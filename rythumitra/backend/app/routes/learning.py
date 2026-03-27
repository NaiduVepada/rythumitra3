from fastapi import APIRouter
from app.utils.response import success_response
import random

router = APIRouter()

MOCK_VIDEOS = [
    {
        "id": "1",
        "title": "Modern Methods of Organic Farming",
        "url": "https://www.youtube.com/embed/5T7F9Y-0_v0",
        "category": "Organic Farming",
        "thumbnail": "https://img.youtube.com/vi/5T7F9Y-0_v0/maxresdefault.jpg",
        "duration": "12:34",
        "language": "Telugu"
    },
    {
        "id": "2",
        "title": "Smart Drip Irrigation Techniques for Farmers",
        "url": "https://www.youtube.com/embed/ULJHwnJ5k7A",
        "category": "Irrigation",
        "thumbnail": "https://img.youtube.com/vi/ULJHwnJ5k7A/hqdefault.jpg",
        "duration": "15:22",
        "language": "Telugu"
    },
    {
        "id": "3",
        "title": "Integrated Pest Management for Tomatoes",
        "url": "https://www.youtube.com/embed/L0-gTsAZbqg",
        "category": "Pest Control",
        "thumbnail": "https://img.youtube.com/vi/L0-gTsAZbqg/hqdefault.jpg",
        "duration": "10:45",
        "language": "Hindi"
    },
    {
        "id": "4",
        "title": "Paddy Cultivation - Complete Guide",
        "url": "https://www.youtube.com/embed/J3RB7hqLqEk",
        "category": "Crop Cultivation",
        "thumbnail": "https://img.youtube.com/vi/J3RB7hqLqEk/hqdefault.jpg",
        "duration": "20:10",
        "language": "Telugu"
    },
    {
        "id": "5",
        "title": "Vermicompost Making at Home",
        "url": "https://www.youtube.com/embed/5J37YRfnWGI",
        "category": "Organic Farming",
        "thumbnail": "https://img.youtube.com/vi/5J37YRfnWGI/hqdefault.jpg",
        "duration": "8:55",
        "language": "English"
    },
    {
        "id": "6",
        "title": "Soil Testing & Fertilizer Management",
        "url": "https://www.youtube.com/embed/V_k7MFXXa8s",
        "category": "Soil Health",
        "thumbnail": "https://img.youtube.com/vi/V_k7MFXXa8s/hqdefault.jpg",
        "duration": "13:28",
        "language": "Hindi"
    },
    {
        "id": "7",
        "title": "Cotton Cultivation Best Practices",
        "url": "https://www.youtube.com/embed/VuwzKfNkFGE",
        "category": "Crop Cultivation",
        "thumbnail": "https://img.youtube.com/vi/VuwzKfNkFGE/hqdefault.jpg",
        "duration": "18:05",
        "language": "Telugu"
    },
    {
        "id": "8",
        "title": "How to Apply for PM-KISAN Scheme",
        "url": "https://www.youtube.com/embed/Ktz-tphfXS8",
        "category": "Government Schemes",
        "thumbnail": "https://img.youtube.com/vi/Ktz-tphfXS8/hqdefault.jpg",
        "duration": "7:30",
        "language": "Telugu"
    },
    {
        "id": "9",
        "title": "Natural Pest Repellents Using Neem",
        "url": "https://www.youtube.com/embed/ZZ3mGIRMFBE",
        "category": "Pest Control",
        "thumbnail": "https://img.youtube.com/vi/ZZ3mGIRMFBE/hqdefault.jpg",
        "duration": "9:15",
        "language": "English"
    },
    {
        "id": "10",
        "title": "Greenhouse Farming for Small Farmers",
        "url": "https://www.youtube.com/embed/T5AMQ-FJrRQ",
        "category": "Modern Farming",
        "thumbnail": "https://img.youtube.com/vi/T5AMQ-FJrRQ/hqdefault.jpg",
        "duration": "22:40",
        "language": "Hindi"
    },
    {
        "id": "11",
        "title": "Natural Farming Techniques (Subhash Palekar)",
        "url": "https://www.youtube.com/embed/w7W_m1FvHkM",
        "category": "Natural Farming",
        "thumbnail": "https://img.youtube.com/vi/w7W_m1FvHkM/hqdefault.jpg",
        "duration": "25:15",
        "language": "Telugu"
    },
    {
        "id": "12",
        "title": "Poultry Farming Business Guide",
        "url": "https://www.youtube.com/embed/qL_m1gKx0I0",
        "category": "Livestock",
        "thumbnail": "https://img.youtube.com/vi/qL_m1gKx0I0/hqdefault.jpg",
        "duration": "14:50",
        "language": "Telugu"
    },
    {
        "id": "13",
        "title": "Mushroom Cultivation at Home",
        "url": "https://www.youtube.com/embed/8RjndX-S9YI",
        "category": "Cottage Industry",
        "thumbnail": "https://img.youtube.com/vi/8RjndX-S9YI/hqdefault.jpg",
        "duration": "11:20",
        "language": "Hindi"
    },
    {
        "id": "14",
        "title": "Hydroponics for Beginners",
        "url": "https://www.youtube.com/embed/x_p85v_8NFA",
        "category": "Modern Farming",
        "thumbnail": "https://img.youtube.com/vi/x_p85v_8NFA/hqdefault.jpg",
        "duration": "16:45",
        "language": "English"
    },
    {
        "id": "15",
        "title": "Beekeeping (Apiculture) Full Guide",
        "url": "https://www.youtube.com/embed/2-nF7Y7F-zI",
        "category": "Allied Activities",
        "thumbnail": "https://img.youtube.com/vi/2-nF7Y7F-zI/hqdefault.jpg",
        "duration": "19:30",
        "language": "Telugu"
    }
]

CATEGORIES = list(set(v["category"] for v in MOCK_VIDEOS))

@router.get("/")
async def get_learning_videos(category: str = None, language: str = None):
    videos = MOCK_VIDEOS
    if category:
        videos = [v for v in videos if v["category"].lower() == category.lower()]
    if language:
        videos = [v for v in videos if v["language"].lower() == language.lower()]
    return success_response(data=videos)

@router.get("/categories")
async def get_categories():
    return success_response(data=CATEGORIES)
