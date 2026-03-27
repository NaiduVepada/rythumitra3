from fastapi import APIRouter
from app.utils.security import create_access_token
from datetime import timedelta

router_utils = None  # placeholder

def create_refresh_token(data: dict) -> str:
    """Create a longer-lived refresh token (7 days)"""
    return create_access_token(data, expires_delta=timedelta(days=7))
