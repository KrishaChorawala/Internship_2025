from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api import router as user_router
from flight_api import router as flight_router
from apis.gemini_chat import gemini_router
from apis.chatbot_api import chatbot_router
from apis.localtips import localtips_router   
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(user_router)
app.include_router(flight_router)
app.include_router(gemini_router)
app.include_router(chatbot_router)
app.include_router(localtips_router)   

@app.get("/")
def read_root():
    return {"message": "Hello, FastAPI"}
