from fastapi import APIRouter
from pydantic import BaseModel
import google.generativeai as genai

gemini_router = APIRouter()

genai.configure(api_key="AIzaSyBITcAxHTgiLhVDVbJt3QjfmMxq3k-kvGk")

class Chatrequest(BaseModel):
    query: str

@gemini_router.post("/chat")
def getmini_chat(data: Chatrequest):
    prompt = (
    f"User search query: {data.query}\n"
    "Return the answer in the following strict JSON format ONLY. No explanations, no markdown, no extra text at all.\n"
    "IMPORTANT STYLE RULES – FOLLOW EXACTLY:\n"
    "- Write everything in short, simple, point-wise sentences (bullet-point style English)\n"
    "- Keep every field concise: 1–3 short sentences max per field\n"
    "- Do NOT write long paragraphs\n"
    "{\n"
    '  "title": "Itinerary Title",\n'
    '  "days": [\n'
    '    {\n'
    '      "time": "Day 1",\n'
    '      "title": "Day Title",\n'
    '      "desc": "Short description – 1–3 short points only",\n'
    '      "activity": "3–5 short bullet-style activities, keep each very brief",\n'
    '      "hotel": "Plausible, real-sounding hotel name (different each day)",\n'
    '      "transport": "Short transport info – 1 sentence",\n'
    '      "weather": "Typical weather – 1 short sentence, vary per day"\n'
    '    }\n'
    '    // More days...\n'
    '  ],\n'
    '  "foodRecommendations": "List exactly 5 famous local dishes of the destination. For each dish write: • Dish name at Popular Restaurant – ₹price. Use real restaurants and realistic prices.",\n'
    '  "approxBudget": "Estimated total budget for the entire trip (mid-range, per person) in INR. Just one number range. Example: ₹35,000 - ₹45,000"\n'
    '}\n'
    "Only output the pure JSON. Nothing else."
)
    try:
        model = genai.GenerativeModel(model_name="models/gemini-2.5-flash")
        response = model.generate_content(prompt)
        answer = response.text
    except Exception as e:
        answer = f"Gemini API error: {e}"

    return { "answer": answer }