# TripSero – AI-Powered Travel Planning Platform

TripSero is a travel planning web application that helps users explore destinations, generate personalized trip itineraries, discover local travel tips, and manage their saved trips. It combines a React frontend with a FastAPI backend and Google's Gemini AI for travel-related assistance.

## Features

- **AI itinerary generation:** Get a day-by-day travel plan based on destination, trip duration, preferred month, and travel category.
- **Destination discovery:** Explore featured destinations and open destination itinerary pages.
- **AI travel chatbot:** Ask travel-related questions and receive conversational suggestions.
- **Local travel tips:** Generate destination-specific guidance covering culture, food, common scams, safety, emergency contacts, transport, weather, and money.
- **Flight search and booking records:** Search available flights by origin and destination, select passenger details and travel class, and submit a booking request.
- **User accounts:** Register and log in with user details and password hashing.
- **Wishlist:** Save generated itineraries, view them later, and remove saved trips.
- **Feedback and contact:** Submit feedback and contact messages.
- **Travel information pages:** Browse services, destinations, blog posts, FAQs, policies, and other informational pages.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, React Router, JavaScript, CSS |
| Backend | Python, FastAPI, Uvicorn |
| AI integration | Google Gemini API (gemini-2.5-flash) |
| Database | PostgreSQL, SQLAlchemy |
| Data validation | Pydantic |
| Authentication support | Passlib with bcrypt password hashing |

## Project Structure

~~~text
Internship_2025/
├── backend/
│   ├── apis/
│   │   ├── chatbot_api.py
│   │   ├── gemini_chat.py
│   │   └── localtips.py
│   ├── api.py
│   ├── database_con.py
│   ├── flight_api.py
│   ├── main.py
│   └── requirements.txt
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── App.js
    │   ├── Home.js
    │   ├── login.js
    │   ├── register.js
    │   ├── flight.js
    │   ├── chatbot.js
    │   ├── localtips.js
    │   ├── wishlist.js
    │   └── ...
    └── package.json
~~~

## Getting Started

### Prerequisites

- Python 3.10 or later
- Node.js and npm
- PostgreSQL
- A Google Gemini API key

### 1. Clone the repository

~~~bash
git clone https://github.com/KrishaChorawala/Internship_2025.git
cd Internship_2025
~~~

### 2. Configure the backend

Open a terminal in the project directory:

~~~bash
cd backend
python -m venv venv
~~~

Activate the virtual environment.

**Windows (PowerShell):**

~~~powershell
.\venv\Scripts\Activate.ps1
~~~

**macOS / Linux:**

~~~bash
source venv/bin/activate
~~~

Install the Python dependencies:

~~~bash
pip install -r requirements.txt
~~~

### 3. Configure PostgreSQL

Create a PostgreSQL database named **register**, or update the database name and connection details in **backend/database_con.py** to match your local setup.

The current project code defines the PostgreSQL connection in database_con.py. Update it with your own local database credentials before starting the backend. Do not commit real database passwords or API keys to GitHub.

### 4. Configure the Gemini API key

The Gemini integration is used by the itinerary generator, travel chatbot, and local tips feature.

Add your own Gemini API key to the configuration used by these backend modules:

- backend/apis/gemini_chat.py
- backend/apis/chatbot_api.py
- backend/apis/localtips.py

The current source files contain placeholder API-key values. Replace them with a valid key for local testing. For a production deployment, load secrets from environment variables rather than hardcoding them in source files.

### 5. Run the backend

From the backend directory, with the virtual environment activated:

~~~bash
uvicorn main:app --reload
~~~

The FastAPI server will run at:

http://localhost:8000

Interactive API documentation is available at:

http://localhost:8000/docs

### 6. Run the frontend

Open a second terminal:

~~~bash
cd frontend
npm install
npm start
~~~

The React development server will normally open at:

http://localhost:3000

Keep the backend and frontend running while using the application.

## Main API Routes

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /register | Register a user |
| POST | /login | Authenticate a user |
| POST | /chat | Generate an AI travel itinerary |
| POST | /chatbot | Get a response from the travel chatbot |
| POST | /local-tips | Generate local tips for a destination |
| GET | /flights | Retrieve flights, with optional origin and destination filters |
| POST | /book | Save a flight booking |
| POST | /feedback | Submit user feedback |
| POST | /contact | Submit a contact message |

## How It Works

1. A user registers or logs in through the React application.
2. The user selects a destination and enters trip preferences.
3. The frontend sends the travel query to the FastAPI backend.
4. The backend sends a structured prompt to Gemini and returns the generated itinerary.
5. The user can view the itinerary and save it to their wishlist.
6. Other travel tools, including the chatbot, local tips, and flight search, communicate with their respective backend routes.

## Notes

- The frontend uses http://localhost:8000 for backend API requests in the current development setup.
- Saved wishlist entries are stored in the browser's local storage.
- User, feedback, contact, flight, and booking data use the PostgreSQL database configured in the backend.
- Flight search and booking features depend on the flight records available in the configured database.
- Keep API keys and database credentials private. Do not upload real secrets to a public repository.

## Future Improvements

- Move all credentials and API URLs into environment-based configuration.
- Add stronger authentication and authorization for protected backend routes.
- Add automated tests for frontend components and backend endpoints.
- Improve flight availability and booking integrations with a live flight data provider.
- Deploy the frontend and backend with production-ready configuration.

---

**Developed as part of the 2025 internship project.**
