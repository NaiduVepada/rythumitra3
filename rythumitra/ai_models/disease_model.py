import os
import base64
import httpx
from dotenv import load_dotenv

load_dotenv()

class DiseaseDetectionModel:
    def __init__(self):
        self.api_key = os.getenv("NVIDIA_API_KEY")
        self.base_url = "https://integrate.api.nvidia.com/v1/chat/completions"
        
    async def predict(self, image_bytes: bytes):
        """
        Uses NVIDIA NIM (Llama-3-Vision) to analyze the plant image.
        """
        if not self.api_key:
            return {
                "disease": "System Config Error",
                "treatment": "NVIDIA API Key missing in .env",
                "confidence": 0.0
            }

        # Encode image to base64
        base64_image = base64.b64encode(image_bytes).decode('utf-8')

        payload = {
            "model": "meta/llama-3.2-11b-vision-instruct",
            "messages": [
                {
                    "role": "user",
                    "content": [
                        {"type": "text", "text": "Identify the plant disease in this image and provide a brief treatment plan. Return in JSON format: {'disease': 'name', 'treatment': 'details', 'confidence': 0.95}"},
                        {"type": "image_url", "image_url": {"url": f"data:image/jpeg;base64,{base64_image}"}}
                    ]
                }
            ],
            "max_tokens": 512,
            "temperature": 0.2,
            "response_format": {"type": "json_object"}
        }

        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }

        async with httpx.AsyncClient() as client:
            try:
                response = await client.post(self.base_url, headers=headers, json=payload, timeout=30.0)
                response.raise_for_status()
                result = response.json()
                
                content = result['choices'][0]['message']['content']
                
                # Robust JSON extraction
                import json
                import re
                
                try:
                    # Try direct parse
                    return json.loads(content)
                except json.JSONDecodeError:
                    # Try to extract JSON from backticks or first { to last }
                    match = re.search(r'\{.*\}', content, re.DOTALL)
                    if match:
                        return json.loads(match.group())
                    raise ValueError("No valid JSON found in response")
                    
            except Exception as e:
                return {
                    "disease": "Detection Error",
                    "treatment": f"Could not analyze image: {str(e)}",
                    "confidence": 0.0
                }

disease_model = DiseaseDetectionModel()
