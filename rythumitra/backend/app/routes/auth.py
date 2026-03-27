from fastapi import APIRouter, Depends
from app.models.user import UserCreate, UserLogin, UserResponse, Token
from app.services.auth import AuthService
from app.database.connection import get_db
from app.utils.response import success_response
from app.utils.deps import get_current_user

router = APIRouter()

@router.post("/register", response_model=UserResponse)
async def register(user: UserCreate, otp: str = None, db = Depends(get_db)):
    result = await AuthService.register_user(user, otp, db)
    return result

@router.post("/request-otp")
async def request_otp(email: str, db = Depends(get_db)):
    result = await AuthService.request_otp(email, db)
    return result

@router.post("/login", response_model=Token)
async def login(user_login: UserLogin, db = Depends(get_db)):
    result = await AuthService.login_user(user_login, db)
    return result

@router.get("/me", response_model=UserResponse)
async def get_me(current_user: UserResponse = Depends(get_current_user)):
    return current_user
