from fastapi import APIRouter
from pydantic import BaseModel
import google.generativeai as genai

chatbot_router = APIRouter()

# ✅ Replace with your actual Gemini API key
genai.configure(api_key="AIzaSyAH6sE5veyNOoie3EuGDYxOWoPGupTdVtU")

class ChatRequest(BaseModel):
    query: str

@chatbot_router.post("/chatbot")
def chatbot(data: ChatRequest):
    prompt = (
    f"You are a helpful travel assistant chatbot for a website called Tripsero.\n"
    f"User query: {data.query}\n\n"
    "If the user asks something unrelated to travel, or asks about support, problems, help, or complains, then reply politely and add this line:\n"
    '"You can also contact our support at support@tripsero.com."\n\n'
    "If the user asks a travel-related question (e.g., destinations, bookings, weather, suggestions), give a helpful and concise answer without mentioning email.\n\n"
    "Keep your tone friendly and conversational. Limit the response to 3–5 sentences.\n"
    "Do not return markdown, headings, or HTML. Only reply in clean, readable text."
)


    try:
        model = genai.GenerativeModel("models/gemini-1.5-flash-latest")
        response = model.generate_content(prompt)

        if hasattr(response, "text") and response.text:
            return {"answer": response.text.strip()}
        else:
            return {"answer": "Sorry, I couldn't process your request."}

    except Exception as e:
        return {"answer": f"Gemini API Error: {str(e)}"}
