import os
import httpx
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from app.utils.response import success_response
from app.utils.deps import get_current_user
from dotenv import load_dotenv

load_dotenv()

router = APIRouter()

class ChatMessage(BaseModel):
    message: str

NVIDIA_API_KEY = os.getenv("NVIDIA_API_KEY")
NVIDIA_BASE_URL = "https://integrate.api.nvidia.com/v1/chat/completions"

async def get_bot_reply(message: str) -> str:
    if not NVIDIA_API_KEY:
        return "I'm sorry, my AI engine is not configured (missing NVIDIA API Key)."

    payload = {
        "model": "meta/llama-3.1-70b-instruct", 
        "messages": [
            {
                "role": "system",
                "content": "You are RythuMitra AI, a helpful and knowledgeable agricultural assistant for Indian farmers. Answer queries about crops, diseases, market prices, and government schemes. Keep responses concise and practical. If the user greets you, respond warmly."
            },
            {
                "role": "user",
                "content": message
            }
        ],
        "max_tokens": 512,
        "temperature": 0.5
    }

    headers = {
        "Authorization": f"Bearer {NVIDIA_API_KEY}",
        "Content-Type": "application/json"
    }

    async with httpx.AsyncClient() as client:
        try:
            response = await client.post(NVIDIA_BASE_URL, headers=headers, json=payload, timeout=20.0)
            response.raise_for_status()
            result = response.json()
            return result['choices'][0]['message']['content']
        except Exception as e:
            return f"I'm having trouble connecting to my brain right now: {str(e)}"

@router.post("/")
async def chat_with_bot(chat: ChatMessage, current_user=Depends(get_current_user)):
    reply = await get_bot_reply(chat.message)
    return success_response(data={"reply": reply, "user": current_user.full_name})
