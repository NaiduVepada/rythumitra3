from fastapi import APIRouter, Depends, HTTPException
from typing import List
from datetime import datetime
from bson import ObjectId
from app.database.connection import get_db
from app.models.marketplace import ProductResponse, OrderCreate, OrderResponse
from app.utils.response import success_response
from app.utils.deps import get_current_user

router = APIRouter()

# Seed products (injected if DB is empty)
SEED_PRODUCTS = [
    {"name": "Hybrid Rice Seeds (1kg)", "description": "High-yield hybrid rice seeds suitable for Kharif season.", "price": 180.0, "category": "Seeds", "stock": 500, "image_url": "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300"},
    {"name": "Premium Cotton Seeds (500g)", "description": "Bt Cotton hybrid seeds. Pest-resistant.", "price": 850.0, "category": "Seeds", "stock": 300, "image_url": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300"},
    {"name": "DAP Fertilizer (50kg bag)", "description": "Di-Ammonium Phosphate — promotes root growth.", "price": 1350.0, "category": "Fertilizers", "stock": 150, "image_url": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300"},
    {"name": "Urea Fertilizer (50kg)", "description": "Nitrogen-rich fertilizer for vegetative growth.", "price": 266.0, "category": "Fertilizers", "stock": 200, "image_url": "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=300"},
    {"name": "Neem Pesticide Spray (1L)", "description": "100% organic neem-based pesticide.", "price": 320.0, "category": "Pesticides", "stock": 400, "image_url": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300"},
    {"name": "Drip Irrigation Kit (1 Acre)", "description": "Complete drip irrigation set for 1 acre.", "price": 12500.0, "category": "Equipment", "stock": 50, "image_url": "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=300"},
    {"name": "Soil Testing Kit", "description": "Quick soil pH and nutrient testing kit.", "price": 450.0, "category": "Equipment", "stock": 200, "image_url": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300"},
    {"name": "Organic Vermicompost (25kg)", "description": "Premium earthworm compost.", "price": 280.0, "category": "Fertilizers", "stock": 600, "image_url": "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=300"},
    {"name": "Portable Water Pump (1HP)", "description": "Energy-efficient submersible pump for field irrigation.", "price": 4800.0, "category": "Equipment", "stock": 80, "image_url": "https://images.unsplash.com/photo-1597773266842-a0aa8ed34c9d?w=300"},
    {"name": "Maize Hybrid Seeds (1kg)", "description": "High-yielding maize hybrid. Drought tolerant.", "price": 220.0, "category": "Seeds", "stock": 350, "image_url": "https://images.unsplash.com/photo-1589927986089-35812388d1f4?w=300"},
    {"name": "Mini Power Tiller (15HP)", "description": "Powerful mini tiller for small and medium farms.", "price": 45000.0, "category": "Equipment", "stock": 20, "image_url": "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=300"},
    {"name": "Sunflower Seeds (2kg)", "description": "Oil-rich sunflower seeds for high productivity.", "price": 450.0, "category": "Seeds", "stock": 400, "image_url": "https://images.unsplash.com/photo-1597047025219-48226e6c888d?w=300"},
    {"name": "Potash Fertilizer (50kg)", "description": "Improves crop quality and disease resistance.", "price": 950.0, "category": "Fertilizers", "stock": 250, "image_url": "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?w=300"},
    {"name": "Fungal Activator (500ml)", "description": "Bio-fungicide for protection against root rot.", "price": 380.0, "category": "Pesticides", "stock": 300, "image_url": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=300"},
    {"name": "Electric Backpack Sprayer", "description": "16L capacity, rechargeable battery operated.", "price": 2200.0, "category": "Equipment", "stock": 100, "image_url": "https://images.unsplash.com/photo-1591113000508-e4b7858c1566?w=300"},
    {"name": "Wheat Seeds HD 2967 (40kg)", "description": "High yield wheat seeds variety.", "price": 1400.0, "category": "Seeds", "stock": 150, "image_url": "https://images.unsplash.com/photo-1586528116311-ad86d63d6411?w=300"},
]

async def seed_products(db):
    count = await db["products"].count_documents({})
    if count == 0:
        await db["products"].insert_many(SEED_PRODUCTS)

@router.get("/products", response_model=None)
async def get_products(category: str = None, db=Depends(get_db)):
    await seed_products(db)
    query = {}
    if category:
        query["category"] = category
    products_cursor = db["products"].find(query)
    products = await products_cursor.to_list(length=100)
    for p in products:
        p["id"] = str(p["_id"])
        del p["_id"]
    return success_response(data=products)

@router.get("/products/categories")
async def get_categories(db=Depends(get_db)):
    await seed_products(db)
    categories = await db["products"].distinct("category")
    return success_response(data=categories)

@router.post("/orders", response_model=None)
async def create_order(order: OrderCreate, current_user=Depends(get_current_user), db=Depends(get_db)):
    total_amount = sum(item.price * item.quantity for item in order.items)
    order_dict = order.dict()
    order_dict["user_id"] = current_user.id
    order_dict["total_amount"] = total_amount
    order_dict["status"] = "Pending"
    order_dict["created_at"] = datetime.utcnow()
    result = await db["orders"].insert_one(order_dict)
    order_dict["id"] = str(result.inserted_id)
    del order_dict["_id"]
    return success_response(data=order_dict, message="Order placed successfully! 🎉")

@router.get("/orders/me", response_model=None)
async def get_my_orders(current_user=Depends(get_current_user), db=Depends(get_db)):
    orders_cursor = db["orders"].find({"user_id": current_user.id}).sort("created_at", -1)
    orders = await orders_cursor.to_list(length=100)
    for o in orders:
        o["id"] = str(o["_id"])
        del o["_id"]
    return success_response(data=orders)
