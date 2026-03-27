import logging
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from app.database.connection import connect_to_mongo, close_mongo_connection
from app.routes.auth import router as auth_router
from app.routes.weather import router as weather_router
from app.routes.advisory import router as advisory_router
from app.routes.disease import router as disease_router
from app.routes.marketplace import router as marketplace_router
from app.routes.market import router as market_router
from app.routes.chatbot import router as chatbot_router
from app.routes.learning import router as learning_router
from app.routes.schemes import router as schemes_router
from app.routes.notifications import router as notifications_router
from app.routes.otp import router as otp_router

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    handlers=[
        logging.StreamHandler()
    ]
)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="RythuMitra API",
    description="Backend API for AI-Powered Smart Agriculture Platform",
    version="1.0.0"
)

# CORS enabled
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Startup & Shutdown Events
@app.on_event("startup")
async def startup_db_client():
    logger.info("Starting up database client...")
    await connect_to_mongo()

@app.on_event("shutdown")
async def shutdown_db_client():
    logger.info("Shutting down database client...")
    await close_mongo_connection()

# Global Exception Handling
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    import traceback
    logger.error(f"Global exception: {exc}\n{traceback.format_exc()}")
    return JSONResponse(
        status_code=500,
        content={"status": "error", "message": "An unexpected error occurred", "details": str(exc)}
    )

@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    logger.error(f"Validation error: {exc.errors()}")
    return JSONResponse(
        status_code=422,
        content={"status": "error", "message": "Validation Error", "details": exc.errors()}
    )

# Include Routers
app.include_router(auth_router, prefix="/api/auth", tags=["Authentication"])
app.include_router(otp_router, prefix="/api/otp", tags=["OTP Verification"])
app.include_router(weather_router, prefix="/api/weather", tags=["Weather"])
app.include_router(advisory_router, prefix="/api/advisory", tags=["Crop Advisory"])
app.include_router(disease_router, prefix="/api/disease", tags=["Disease Detection"])
app.include_router(marketplace_router, prefix="/api/marketplace", tags=["Marketplace"])
app.include_router(market_router, prefix="/api/market-prices", tags=["Market Prices"])
app.include_router(chatbot_router, prefix="/api/chatbot", tags=["Chatbot"])
app.include_router(learning_router, prefix="/api/learning", tags=["Learning"])
app.include_router(schemes_router, prefix="/api/schemes", tags=["Schemes"])
app.include_router(notifications_router, prefix="/api/notifications", tags=["Notifications"])

@app.get("/")
async def root():
    return {"status": "success", "data": {"message": "Welcome to RythuMitra API"}}
