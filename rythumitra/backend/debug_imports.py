import sys
import os

# Add app to path
sys.path.append(os.path.join(os.getcwd(), "."))

print("Checking imports...")

print("Importing fastapi...")
from fastapi import FastAPI
print("Importing app.database.connection...")
from app.database.connection import connect_to_mongo
print("Importing app.routes.auth...")
from app.routes.auth import router as auth_router
print("Importing app.routes.weather...")
from app.routes.weather import router as weather_router
print("Successfully imported everything!")
