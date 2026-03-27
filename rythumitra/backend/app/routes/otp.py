import random
import string
import logging
from datetime import datetime, timedelta
from fastapi import APIRouter, Depends, HTTPException, status
from app.database.connection import get_db
from app.models.otp import OTPRequest, OTPVerify
from app.services.email import EmailService
from app.utils.response import success_response, error_response

router = APIRouter()
logger = logging.getLogger(__name__)

# Helper to generate numeric OTP
def generate_otp(length=6):
    return ''.join(random.choices(string.digits, k=length))

@router.post("/send-otp")
async def send_otp(request: OTPRequest, db = Depends(get_db)):
    email = request.email.lower()
    otp_code = generate_otp()
    expiry = datetime.utcnow() + timedelta(minutes=5)

    # Store in DB (upsert)
    try:
        await db["otps"].update_one(
            {"email": email},
            {"$set": {
                "otp": otp_code,
                "expires_at": expiry,
                "created_at": datetime.utcnow()
            }},
            upsert=True
        )

        # Send via email service
        result = await EmailService.send_otp_email(email, otp_code)

        if result.get("success") or result.get("mock"):
            msg = "OTP sent successfully to your email."
            if result.get("mock"):
                msg = f"MOCK MODE: OTP is {otp_code} (Check backend console)"

            logger.info(f"OTP {otp_code} processed for {email}")
            return success_response(message=msg)
        else:
            return error_response(message="Failed to send OTP email. Please try again later.", status_code=500)

    except Exception as e:
        logger.error(f"Error in send_otp: {str(e)}")
        return error_response(message="Internal server error", status_code=500)

@router.post("/verify-otp")
async def verify_otp(request: OTPVerify, db = Depends(get_db)):
    email = request.email.lower()
    otp_input = request.otp

    try:
        # Find record
        otp_record = await db["otps"].find_one({"email": email})

        if not otp_record:
            return error_response(message="No OTP request found for this email.", status_code=400)

        # Check expiry
        if datetime.utcnow() > otp_record["expires_at"]:
            return error_response(message="OTP has expired. Please request a new one.", status_code=400)

        # Check match
        if otp_record["otp"] != otp_input:
            logger.warning(f"Failed OTP attempt for {email}: expected {otp_record['otp']}, got {otp_input}")
            return error_response(message="Invalid OTP. Please check and try again.", status_code=400)

        # Success - delete the OTP record so it can't be reused
        await db["otps"].delete_one({"email": email})

        logger.info(f"OTP verified successfully for {email}")
        return success_response(message="OTP verified successfully!")

    except Exception as e:
        logger.error(f"Error in verify_otp: {str(e)}")
        return error_response(message="Internal server error", status_code=500)
