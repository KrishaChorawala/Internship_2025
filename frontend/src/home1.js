import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./home1.css";
import ladakh from "./ladakh.jpg";
import bangkok from "./bangkok.jpg";
import kyoto from "./kyoto.jpg";
import tokyo from "./tokyo.jpg";
import kashmir from "./kashmir.jpg";
import switzerland from "./switzerland.jpg";
import kucth from "./kutch.jpg";
import ProfileAvatar from "./ProfileAvatar";
import ProfileSidebar from "./ProfileSidebar";
import Chatbot from "./chatbot";

const images = [
  { src: ladakh, title: "Ladakh" },
  { src: bangkok, title: "Bangkok" },
  { src: kyoto, title: "Kyoto" },
  { src: tokyo, title: "Tokyo" },
  { src: kashmir, title: "Kashmir" },
  { src: switzerland, title: "Switzerland" },
  { src: kucth, title: "Kutch" },
];

function Home1() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [showSidebar, setShowSidebar] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("loginData"));
    if (stored) setUser(stored);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loginData");
    localStorage.removeItem("user");
    setUser(null);
    setShowSidebar(false);
  };

  const handlePrev = () => {
    setCarouselIndex(carouselIndex === 0 ? images.length - 1 : carouselIndex - 1);
  };

  const handleNext = () => {
    setCarouselIndex((carouselIndex + 1) % images.length);
  };

  const visibleCards = [];
  for (let i = 0; i < 4; i++) {
    visibleCards.push(images[(carouselIndex + i) % images.length]);
  }

  return (
    <div className="home1-bg-container">
<header className="navbar">
  <div className="logo">TripSero</div>

  <div className="navbar-right">
    
    <div className="navbar-links">
      <a onClick={() => navigate("/About")}>About</a>
      <a onClick={() => navigate("/Services")}>Services</a>
    </div>

    <div className="auth-area">
      {!user ? (
        <>
          <a onClick={() => navigate("/login")} className="login-link">
            Login
          </a>
          <button className="signup-btn" onClick={() => navigate("/register")}>
            Sign Up
          </button>
        </>
      ) : (
        <div className="profile-container">
          <ProfileAvatar 
            name={user.name} 
            onClick={() => setShowSidebar(!showSidebar)} 
          />
          
          {showSidebar && (
            <ProfileSidebar 
              name={user.name} 
              email={user.email} 
              onLogout={handleLogout}
            />
          )}
        </div>
      )}
    </div>
  </div>
</header>

      <section className="main-hero-row">
        <div className="hero-left-text">
          <h1>Plan Your Journey, Discover The World!</h1>
          <p>
            Your personal itinerary creator—explore new destinations and design unforgettable adventures.<br />
            Let AI guide your trip and create a custom route just for you.<br />
            Ready to start planning? Your next great story begins here!
          </p>
          <button className="start-plan-btn" onClick={() => navigate("/home")}>
            Start Bulding
          </button>
        </div>

        <div className="carousel-cards-section">
          <div className="carousel-glass">
            <div className="carousel-card-row">
              {visibleCards.map((card, idx) => (
                <div
                  className={`carousel-card ${idx === 0 ? "active" : ""}`}
                  key={card.title}
                  style={{
                    left: `${idx * 70}px`,
                    zIndex: visibleCards.length - idx,
                    transform: `scale(${1 - idx * 0.08})`,
                    opacity: idx < 3 ? 1 : 0.7,
                  }}
                >
                  <img src={card.src} alt={card.title} />
                  <div className="carousel-card-title">{card.title}</div>
                </div>
              ))}
            </div>

            <div className="carousel-arrows-container">
              <button className="carousel-arrow left" onClick={handlePrev}>&#10094;</button>
              <button className="carousel-arrow right" onClick={handleNext}>&#10095;</button>
            </div>
          </div>
        </div>
      </section>

       <footer className="footer animated-fadeInUp" style={{ animationDelay: "2.4s" }}>
        <div className="footer-content">
          <div>
            <div className="logo">TripSero</div>
            <p>Contact our travel experts:</p>
            <p>support@TripSero.com</p>
          </div>
          <div className="footer-links">
            <div>
              <h4>Support</h4>
              <Link to="/feedback">Feedback</Link>
              <Link to="/contact">Contact Us</Link>
              <Link to="/faq">Faqs</Link>
              
            </div>
            <div>
              <h4>Company</h4>
              <Link to="/About">About</Link>
              <Link to="/Blog">Blog</Link>
            </div>
            <div>
              <h4>Legal</h4>
              <Link to="/privacyPolicy">Privacy Policy</Link>
              <Link to="/terms">Terms & Conditions</Link>
              <Link to="/CookiePolicy">Cookie Policy</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Copyright © Tripsero 2025</span>
          <div className="social-icons">
           <a href="https://www.facebook.com/TripSero" target="_blank" rel="noopener noreferrer">Facebook</a>
           <a href="https://www.instagram.com/tripsero_" target="_blank" rel="noopener noreferrer">Intagram</a>
             <a href="https://twitter.com/TripSero94278" target="_blank" rel="noopener noreferrer">Twitter</a>
            
          
          </div>
        </div>
      </footer>
<Chatbot />
    </div>
  );
}

export default Home1;
