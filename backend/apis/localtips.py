from fastapi import APIRouter
from pydantic import BaseModel
import google.generativeai as genai
import json
import re

localtips_router = APIRouter()

genai.configure(api_key="AIzaSyBITcAxHTgiLhVDVbJt3QjfmMxq3k-kvGk")

class LocalTipsRequest(BaseModel):
    destination: str
    month: str = None

@localtips_router.post("/local-tips")
def get_local_tips(data: LocalTipsRequest):
    place = data.destination.strip()
    month = f" in {data.month.strip()}" if data.month else ""

    prompt = f"""
You are a helpful travel assistant.
Give short, practical local tips for {place}{month}.
Return ONLY a valid JSON object with these exact keys:

{{
  "culturalTips": "• Tip 1\\n• Tip 2\\n• Tip 3",
  "foodTips": "• Focus on vegetarian options\\n• Best veg thali spots\\n• Avoid non-veg street food",
  "scams": "• Common scams to avoid",
  "safety": "• General safety level",
  "emergencyNumbers": "Police: 100, Ambulance: 108, Women Helpline: 1091",
  "transport": "• Best ways to get around",
  "weatherTips": "• What to pack and expect",
  "moneyTips": "• Cash, cards, ATMs",
  "finalAdvice": "Short summary: is {place} safe for families/solo women/etc?"
}}

Return ONLY the JSON. No extra words, no markdown, no code blocks.
"""

    try:
        model = genai.GenerativeModel("gemini-2.5-flash")
        response = model.generate_content(
            prompt,
            generation_config={
                "temperature": 0.3,
                "response_mime_type": "application/json"  
            }
        )

        raw = response.text.strip()

        json_match = re.search(r"\{.*\}", raw, re.DOTALL)
        if json_match:
            clean_json = json_match.group(0)
        else:
            clean_json = raw

        return json.loads(clean_json)

    except Exception as e:
        print("Gemini failed:", e)
        return {
            "culturalTips": "• Unable to load cultural tips",
            "foodTips": "• Please try again in a moment",
            "scams": "• Check your internet connection",
            "safety": "• Tips temporarily unavailable",
            "emergencyNumbers": "Police: 100, Ambulance: 108",
            "transport": "• Try again later",
            "weatherTips": "• Loading failed",
            "moneyTips": "• Please refresh",
            "finalAdvice": "We are having temporary issues. Please try again in 10 seconds."
        }