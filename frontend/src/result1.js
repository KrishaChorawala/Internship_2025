import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./result1.css";

function parseItinerary(answer) {
  if (!answer) return { days: [], foodRecommendations: "", approxBudget: "" };

  let clean = answer.trim();
  if (clean.startsWith("```json\n")) clean = clean.slice(8);
  else if (clean.startsWith("```json")) clean = clean.slice(7);
  if (clean.endsWith("```")) clean = clean.slice(0, -3);

  try {
    const data = JSON.parse(clean);

    const days = (data.days || []).map((day, idx) => ({
      dayNumber: `Day ${idx + 1}`,
      title: day.title || `Day ${idx + 1}`,
      desc: day.desc || "No description",
      activity: day.activity || "Activities not listed",
      hotel: day.hotel || "Hotel to be confirmed",
      transport: day.transport || "Local transport",
      weather: day.weather || "Typical weather"
    }));

    return {
      days,
      foodRecommendations: data.foodRecommendations || "",
      approxBudget: data.approxBudget || ""
    };
  } catch (e) {
    console.error("Parse error:", e);
    return { days: [], foodRecommendations: "", approxBudget: "" };
  }
}

function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const answer = location.state?.answer || "";
  const place = location.state?.place || "Trip";

  const { days, foodRecommendations, approxBudget } = parseItinerary(answer);

  const saveToWishlist = () => {
    const user = JSON.parse(localStorage.getItem("loginData"));
    if (!user) {
      alert("Please login first!");
      navigate("/login");
      return;
    }
    const tripData = { id: Date.now(), place, days, foodRecommendations, approxBudget, savedOn: new Date().toLocaleDateString("en-IN") };
    const existing = JSON.parse(localStorage.getItem(`wishlist_${user.email}`) || "[]");
    existing.push(tripData);
    localStorage.setItem(`wishlist_${user.email}`, JSON.stringify(existing));
    alert(`${place} saved to Wishlist!`);
  };

  const safeText = (text) => {
    if (!text || typeof text !== "string") return "";
    return text;
  };

  const formatNewLines = (text) => {
    const str = safeText(text);
    return str.replace(/\n/g, "<br/>");
  };

  return (
    <div className="result-container">
      <div className="back-button" onClick={() => navigate(-1)}>
        Back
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

      {safeText(foodRecommendations) && (
        <div className="extra-card food-card">
          <h3>Must-Try Food & Restaurants</h3>
          <div
            className="food-content"
            dangerouslySetInnerHTML={{ __html: formatNewLines(foodRecommendations) }}
          />
        </div>
      )}

      {safeText(approxBudget) && (
        <div className="extra-card budget-card">
          <h3>Approx Budget (per person)</h3>
          <div className="budget-amount">{approxBudget}</div>
          <p className="budget-note">Mid-range · Includes flights, stay, food & activities</p>
        </div>
      )}
    </div>
  );
}

export default Result;