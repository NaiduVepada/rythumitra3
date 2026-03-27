from datetime import timedelta
from fastapi import HTTPException, status
from app.models.user import UserCreate, UserLogin, UserResponse, Token
from app.utils.security import get_password_hash, verify_password, create_access_token, ACCESS_TOKEN_EXPIRE_MINUTES
from bson import ObjectId

class AuthService:
    @staticmethod
    async def request_otp(email: str, db):
        import random
        otp = str(random.randint(100000, 999999))
        
        # Store OTP in DB with expiry (mocking for now, could use TTL index)
        await db["otps"].update_one(
            {"email": email},
            {"$set": {"otp": otp, "created_at": ObjectId().generation_time}},
            upsert=True
        )
        
        # In a real app, send email here. For now, log to console.
        print(f"DEBUG: OTP for {email} is {otp}")
        
        return {"message": f"OTP sent to {email}. (Check server logs for mock OTP)"}

    @staticmethod
    async def register_user(user: UserCreate, otp: str, db):
        # Check if user already exists
        existing_user = await db["users"].find_one({"email": user.email})
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )
            
        # Hash password and save
        user_dict = user.dict()
        user_dict["password"] = get_password_hash(user_dict["password"])
        
        result = await db["users"].insert_one(user_dict)
        
        # Clear OTP after successful registration
        await db["otps"].delete_one({"email": user.email})
        
        # Prepare response
        response_data = {
            "id": str(result.inserted_id),
            "full_name": user_dict["full_name"],
            "email": user_dict["email"],
            "role": user_dict["role"],
            "phone": user_dict.get("phone") or None,
            "location": user_dict.get("location") or None
        }
        
        return UserResponse(**response_data)

    @staticmethod
    async def login_user(user_login: UserLogin, db):
        # Find user
        user = await db["users"].find_one({"email": user_login.email})
        if not user or not verify_password(user_login.password, user["password"]):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect email or password",
                headers={"WWW-Authenticate": "Bearer"},
            )
        
        # Prepare response with proper field mapping
        response_data = {
            "id": str(user["_id"]),
            "full_name": user.get("full_name"),
            "email": user.get("email"),
            "role": user.get("role"),
            "phone": user.get("phone") or None,
            "location": user.get("location") or None
        }
        user_response = UserResponse(**response_data)
        
        # Create token
        access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = create_access_token(
            data={"sub": user["email"]}, expires_delta=access_token_expires
        )
        
        return Token(
            access_token=access_token,
            token_type="bearer",
            user=user_response
        )
