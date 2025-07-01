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
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo animated-fadeInDown">Tripsero </div>
        <div className="nav-buttons">
          <nav>
              <a onClick={() => navigate("/login")} className="animated-fadeInDown" style={{ animationDelay: "0.3s" }}>Login</a>
              <a onClick={() => navigate("/register")} className="animated-fadeInDown" style={{ animationDelay: "0.5s" }}>Register</a>
              <a onClick={() => navigate("/About")} className="animated-fadeInDown" style={{ animationDelay: "0.6s" }}>About</a>
              <a onClick={() => navigate("/Services")} className="animated-fadeInDown" style={{ animationDelay: "0.6s" }}>Services</a>

            </nav>
        </div>
      </nav>

      <section className="services-hero">
        <h1>Our Services</h1>
        <p>
          Explore the exclusive travel services we offer to make your journey smooth and memorable!
        </p>
      </section>
      <section className="services-list">
        <div className="service-card">
          <span className="service-icon">🛫</span>
          <h2>Flight Bookings</h2>
          <p>Book domestic and international flights at the best prices with instant confirmation.</p>
        </div>
        <div className="service-card">
          <span className="service-icon">🏨</span>
          <h2>Hotel Reservations</h2>
          <p>Choose from a wide range of hotels, resorts, and homestays to suit every budget.</p>
        </div>
        <div className="service-card">
          <span className="service-icon">🚗</span>
          <h2>Car Rentals</h2>
          <p>Rent cars for city travel, sightseeing, or airport transfers with flexible plans.</p>
        </div>
        <div className="service-card">
          <span className="service-icon">🌏</span>
          <h2>Tour Packages</h2>
          <p>Pick from curated tour packages and experience popular destinations like a local.</p>
        </div>
        <div className="service-card">
          <span className="service-icon">🛳️</span>
          <h2>Cruise Bookings</h2>
          <p>Sail across the oceans with luxurious cruise bookings for families and couples.</p>
        </div>
        <div className="service-card">
          <span className="service-icon">📝</span>
          <h2>Visa Assistance</h2>
          <p>Get end-to-end support for your travel visa application and documentation.</p>
        </div>
      </section>
    </div>   
   
  );
}      
export default Services;