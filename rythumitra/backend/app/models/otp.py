from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional

class OTPRequest(BaseModel):
    email: EmailStr

class OTPVerify(BaseModel):
    email: EmailStr
    otp: str

class OTPRecord(BaseModel):
    email: EmailStr
    otp: str
    expires_at: datetime
    created_at: datetime = datetime.utcnow()
