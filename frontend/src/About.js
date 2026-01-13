import React from "react";
import { useNavigate } from "react-router-dom";
import "./About.css";
import r14 from "./r14.jpg";

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="about-root">
      
      <header className="navbar">
        <div className="logo">TripSero</div>
        <div className="navbar-right">
          <div className="navbar-links">
            <a onClick={() => navigate("/")}>Home</a>
            <a onClick={() => navigate("/Services")}>Services</a>
            <a onClick={() => navigate("/Wishlist")}>Wishlist</a>

          </div>
        </div>
      </header>

      <main className="about-main">
        <section className="about-info">
          <h1>
            About <span className="about-brand-highlight">TripSero</span>
          </h1>
          <p className="about-lead">
            Your AI-powered travel planner with 24×7 chatbot support.
          </p>

          <div className="about-section">
            <h2>Who We Are</h2>
            <p>
              TripSero helps you discover destinations, get AI-generated itineraries, chat with our smart assistant anytime, save trips to your wishlist, read blogs, and book flights easily.
            </p>
          </div>

          <div className="about-section">
            <h2>Why Choose Us?</h2>
            <ul>
              <li>AI-created personalized itineraries</li>
              <li>24×7 smart chatbot support</li>
              <li>Easy wishlist to save dream trips</li>
              <li>Quick flight booking</li>
            </ul>
          </div>

          <div className="about-section">
            <h2>Contact</h2>
            <p>
              Questions? Chat with us or email:{" "}
              <a href="mailto:support@tripsero.com">support@tripsero.com</a>
            </p>
          </div>
        </section>

        <aside className="about-image-side">
          <img src={r14} alt="about" className="about-img-large" />
          <div className="about-img-caption">Plan with AI. Travel with ease!</div>
        </aside>
      </main>
    </div>
  );
}