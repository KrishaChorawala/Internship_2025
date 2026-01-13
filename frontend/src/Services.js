import React from "react";
import { useNavigate } from 'react-router-dom';
import './Services.css';

function Services() {
  const navigate = useNavigate();

  return (
    <div className="About">
      <video
        className="background-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/video/23011-332483109_tiny.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    <header className="navbar">
  <div className="logo">TripSero</div>

  <div className="navbar-right">
    
    <div className="navbar-links">
      <a onClick={() => navigate("/")}>Home</a>
      <a onClick={() => navigate("/About")}>About</a>
      <a onClick={() => navigate("/Wishlist")}>Wishlist</a>

    </div>

  </div>
</header>

      <section className="services-hero">
        <h1>Our Services</h1>
      </section>
      <section className="services-list">
        <div className="service-card">
          <span className="service-icon">📝</span>
          <h2>Itinerary Planner</h2>
          <p>
            Design your own travel itinerary or customize from templates. Perfect for planning your dream trip, day by day.
          </p>
        </div>
        <div className="service-card">
          <span className="service-icon">🛫</span>
          <h2>Flight Booking</h2>
          <p>
            Compare and book flights worldwide, with instant confirmation and transparent pricing.
          </p>
        </div>
        <div className="service-card">
          <span className="service-icon">💡</span>
          <h2>Travel Inspiration</h2>
          <p>
            Explore trending destinations and sample itineraries curated for every kind of traveler.
          </p>
        </div>
        <div className="service-card">
          <span className="service-icon">🔗</span>
          <h2>Smart Suggestions</h2>
          <p>
            Get suggestions for places and activities based on your interests.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Services;