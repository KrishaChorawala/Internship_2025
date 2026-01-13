import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Result.css";

function parseDays(answer) {
  if (!answer) return [];

  let clean = answer.trim();
  if (clean.startsWith("```json\n")) clean = clean.slice(8);
  else if (clean.startsWith("```json")) clean = clean.slice(7);
  if (clean.endsWith("```")) clean = clean.slice(0, -3);

  try {
    const itinerary = JSON.parse(clean);
    return itinerary.days?.map((day, idx) => ({
      dayNumber: `Day ${idx + 1}`,
      title: day.title,
      desc: day.desc,
      activity: day.activity,
      hotel: day.hotel,
      transport: day.transport,
      weather: day.weather
    })) || [];
  } catch (e) {
    return [];
  }
}

function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const answer = location.state?.answer || "No answer found.";
  const place = location.state?.place || "Trip";
  const days = parseDays(answer);

  const saveToWishlist = () => {
    const user = JSON.parse(localStorage.getItem("loginData"));
    if (!user) {
      alert("Please login first!");
      navigate("/login");
      return;
    }

    const tripData = {
      id: Date.now(),
      place: place,
      days: days,
      savedOn: new Date().toLocaleDateString("en-IN")
    };

    const existing = JSON.parse(localStorage.getItem(`wishlist_${user.email}`)) || [];
    existing.push(tripData);
    localStorage.setItem(`wishlist_${user.email}`, JSON.stringify(existing));

    alert(`${place} saved to your Wishlist!`);
  };

  return (
    <div className="result-container">
      <div className="back-button" onClick={() => navigate(-1)}>
        ←
      </div>

      <div className="wishlist-btn-container">
        <button onClick={saveToWishlist} className="wishlist-save-btn">
          Save to Wishlist
        </button>
      </div>

      <h1 className="result-heading">
        {place} {days.length > 0 ? `${days.length}-Day Itinerary` : ""}
      </h1>

      {days.length === 0 && (
        <p className="no-data">Sorry, we couldn’t load the itinerary details.</p>
      )}

      {days.map((day, idx) => (
        <div key={idx} className="result-card">
          <div className="result-icon">📍</div>
          <div className="result-details">
            <div className="result-meta">
              <div className="result-day-label">{day.dayNumber}</div>
              <div className="result-title">{day.title}</div>
            </div>
            <p className="result-desc">{day.desc}</p>
            <p><strong>Activity:</strong> {day.activity}</p>
            <p><strong>Hotel:</strong> {day.hotel}</p>
            <p><strong>Transport:</strong> {day.transport}</p>
            <p><strong>Weather:</strong> {day.weather}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Result;