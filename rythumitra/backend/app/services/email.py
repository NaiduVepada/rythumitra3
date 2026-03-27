import os
import logging
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

SENDGRID_API_KEY = os.getenv("SENDGRID_API_KEY", "")
FROM_EMAIL = os.getenv("FROM_EMAIL", "no-reply@rythumitra.com")

class EmailService:
    @staticmethod
    async def send_otp_email(to_email: str, otp: str):
        # Check if API Key is configured
        if not SENDGRID_API_KEY or SENDGRID_API_KEY == "your_api_key_here":
            logger.warning("="*50)
            logger.warning(f"OTP FOR {to_email} IS: {otp}")
            logger.warning("SENDGRID_API_KEY is not configured. Check backend console for OTP.")
            logger.warning("="*50)
            return {"success": True, "mock": True, "otp": otp}

        message = Mail(
            from_email=FROM_EMAIL,
            to_emails=to_email,
            subject='RythuMitra - Your Verification OTP',
            html_content=f"""
                <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
                    <h2 style="color: #2e7d32;">RythuMitra Verification</h2>
                    <p>Hello,</p>
                    <p>Your One-Time Password (OTP) for registration/login is:</p>
                    <div style="background: #f1f8e9; padding: 15px; font-size: 24px; font-weight: bold; text-align: center; letter-spacing: 5px; color: #1b5e20;">
                        {otp}
                    </div>
                    <p>This OTP is valid for <strong>5 minutes</strong>. Please do not share this code with anyone.</p>
                    <p>If you didn't request this, please ignore this email.</p>
                    <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
                    <p style="font-size: 12px; color: #888;">&copy; 2024 RythuMitra - Smart Farm AI Platform</p>
                </div>
            """
        )
        try:
            sg = SendGridAPIClient(SENDGRID_API_KEY)
            response = sg.send(message)
            logger.info(f"OTP email sent to {to_email}. Status: {response.status_code}")
            return {"success": True, "mock": False}
        except Exception as e:
            logger.error(f"Error sending email via SendGrid: {str(e)}")
            # Fallback to mock behavior in case of error so user isn't stuck during dev
            return {"success": False, "error": str(e), "otp": otp}
