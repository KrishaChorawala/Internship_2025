from fastapi import APIRouter
from pydantic import BaseModel
import google.generativeai as genai

gemini_router = APIRouter()

genai.configure(api_key="AIzaSyAH6sE5veyNOoie3EuGDYxOWoPGupTdVtU")

class Chatrequest(BaseModel):
    query: str

@gemini_router.post("/chat")
def getmini_chat(data: Chatrequest):
    prompt = (
        f"User search query: {data.query}\n"
        "Return the answer in the following strict JSON format:\n"
        "{\n"
        '  "title": "Itinerary Title",\n'
        '  "days": [\n'
        '    {\n'
        '      "time": "Day 1",\n'
        '      "title": "Day Title",\n'
        '      "desc": "Short description",\n'
        '      "activity": "Unique, location-appropriate activities for the day",\n'
        '      "hotel": "Plausible, real-sounding hotel name (different each day)",\n'
        '      "transport": "Transport details for the day",\n'
        '      "weather": "Typical weather for this location and season (unique per day if possible)"\n'
        '    }\n'
        '    // More days...\n'
        '  ]\n'
        '}\n'
        "For each day, ensure the hotel and weather are different and realistic for the location. Only output the JSON, no extra text."
    )
    try:
        model = genai.GenerativeModel(model_name="models/gemini-1.5-flash-latest")
        response = model.generate_content(prompt)
        answer = response.text
    except Exception as e:
        answer = f"Gemini API error: {e}"

    return { "answer": answer }