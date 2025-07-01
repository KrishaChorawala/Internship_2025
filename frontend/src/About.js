import React from "react";
import { useNavigate } from "react-router-dom";
import "./About.css";

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="about-root">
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
      {/* Navbar */}
      <nav className="about-navbar">
        <div className="about-brand">Tripsero </div>
        <div className="about-nav-buttons">
          <button onClick={() => navigate("/")}>Home</button>
          <button onClick={() => navigate("/services")}>Services</button>
          <button onClick={() => navigate("/about")}>About</button>
          <button onClick={() => navigate("/login")}>Login</button>
          <button onClick={() => navigate("/register")}>Register</button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="about-main">
        <section className="about-info">
          <h1>
            About <span className="about-brand-highlight">Travel TIME</span>
          </h1>
          <p className="about-lead">
            Making journeys memorable, comfortable, and full of adventure.
          </p>
          <div className="about-section">
            <h2>Who We Are</h2>
            <p>
              A team of passionate travelers, tech enthusiasts, and local guides from around the world. We curate unique travel experiences, offer seamless bookings, and keep you updated with the latest travel tips.
            </p>
          </div>
          <div className="about-section">
            <h2>Why Choose Us?</h2>
            <ul>
              <li>Handpicked destinations and tours</li>
              <li>Secure, easy booking</li>
              <li>24/7 customer support</li>
              <li>Custom itineraries for every traveler</li>
            </ul>
          </div>
          <div className="about-section">
            <h2>Contact</h2>
            <p>
              Questions? Email us at:{" "}
              <a href="mailto:info@traveltime.com">info@traveltime.com</a>
            </p>
          </div>
        </section>
        <aside className="about-image-side">
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80"
            alt="Travel World"
            className="about-img"
          />
          <div className="about-img-caption">Explore the world with us!</div>
        </aside>
      </main>
    </div>
  );
}