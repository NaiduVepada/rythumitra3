from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from enum import Enum

class Role(str, Enum):
    farmer = "farmer"
    admin = "admin"

class UserCreate(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=50)
    email: EmailStr
    password: str = Field(..., min_length=6)
    role: Role = Role.farmer
    phone: Optional[str] = None
    location: Optional[str] = None
    otp: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: str
    full_name: str
    email: EmailStr
    role: Role
    phone: Optional[str]
    location: Optional[str]

class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse
