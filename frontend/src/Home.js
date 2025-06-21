import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import { user, featured, popularPlaces, myDestinations } from "./data";
import r1 from "./r1.jpg"; // Ya "./r1.png" agar png hai
import r2 from "./r2.jpg"; // Ya "./r1.png" agar png hai
import r4 from "./r4.jpg"; 
import r5 from "./r5.jpg"; 
import r6 from "./r6.jpg"; 
import r7 from "./r7.jpg"; 
import r8 from "./r8.jpg"; 
import r9 from "./r9.jpg"; 
import r10 from "./r10.jpg"; 

function Home() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("Dublin");
  const [date, setDate] = useState("");
  const [maxPrice, setMaxPrice] = useState(5000);

  const [lightboxImg, setLightboxImg] = useState(null);
  const openLightbox = (src) => setLightboxImg(src);
  const closeLightbox = () => setLightboxImg(null);
  return (
    
    <div className="home-container">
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
      {/* Hero Section */}
      <section className="hero animated-hero">
        <div className="hero-overlay">
          <header className="navbar">
            <div className="logo animated-fadeInDown">Magnolia</div>
            <nav>
              <a onClick={() => navigate("/login")} className="animated-fadeInDown" style={{ animationDelay: "0.3s" }}>Login</a>
              <a onClick={() => navigate("/register")} className="animated-fadeInDown" style={{ animationDelay: "0.5s" }}>Register</a>
              <a onClick={() => navigate("/About")} className="animated-fadeInDown" style={{ animationDelay: "0.6s" }}>About</a>
              <a onClick={() => navigate("/Services")} className="animated-fadeInDown" style={{ animationDelay: "0.6s" }}>Services</a>

            </nav>
            <button className="signup-btn animated-fadeInDown" style={{ animationDelay: "0.7s" }}>Sign Up</button>
          </header>
          <div className="hero-content animated-fadeInUp">
            <h1>Discover Your Next Amazing Journey Excitement and Wonder!</h1>
            <p>
              Embark on your most incredible adventure filled with excitement and wonder,
              where every moment is an opportunity to explore new horizons and embrace unforgettable memories.
            </p>
          </div>
          {/* Search Box */}
          <form className="search-box hero-search animated-fadeInUp" style={{ animationDelay: "1.2s" }}>
            <div className="tab-group">
              <button type="button" className="tab active">Travel</button>
              <button type="button" className="tab">Resort</button>
              <button type="button" className="tab">Flight</button>
              <button type="button" className="tab"onClick={() => navigate("/destination")}>Destination</button>           
               </div>
            <div className="search-fields">
              <input type="text" placeholder="Location" />
              <input type="text" placeholder="Departure Month" />
              <input type="text" placeholder="Guests" />
            </div>
            <div className="filters">
              <span>Filters:</span>
              <label><input type="checkbox" /> Best Value</label>
              <label><input type="checkbox" /> Top Rated</label>
              <label><input type="checkbox" /> Affordable</label>
              <label><input type="checkbox" /> Luxury</label>
            </div>
            <button type="submit" className="search-btn">Search Now</button>
          </form>
        </div>
      </section>

      
      {/* Best Deals */}
      <section className="deals animated-fadeInUp" style={{ animationDelay: "1.8s" }}>
        <br></br>
        <h2>Discover the Best Travel Deals of the Month</h2>
        <p>
          Explore top travel packages for every traveler. Whether it’s beach getaways, mountain retreats, or city explorations, we have something special.
        </p>
        <div className="deals-grid">
          <div className="deal-card large animated-fadeInLeft" style={{ animationDelay: "2.1s" }}>
            <img src={r4} alt="Nature" />
            <div className="deal-info">
              <h3>Enjoy the Mesmerizing Beauty of Nature</h3>
            </div>
          </div>
          <div className="deal-card animated-fadeInUp" style={{ animationDelay: "2.2s" }}>
            <img src={r1} alt="Raja Ampat" />
            <div className="deal-info">
              <h4>Raja Ampat, Indonesia</h4>
              <p>$650-$950</p>
              <button>Book Now</button>
            </div>
          </div>
          <div className="deal-card animated-fadeInUp" style={{ animationDelay: "2.3s" }}>
            <img src={r2} alt="Nihiwatu" />
            <div className="deal-info">
              <h4>Nihiwatu, Indonesia</h4>
              <p>$840-$950</p>
              <button>Book Now</button>
            </div>
          </div>
          <div className="deal-card animated-fadeInUp" style={{ animationDelay: "2.4s" }}>
            <img src={r5} alt="Gili Islands" />
            <div className="deal-info">
              <h4>Gili Islands, Indonesia</h4>
              <p>$450-$700</p>
              <button>Book Now</button>
            </div>
          </div>
          <div className="deal-card animated-fadeInUp" style={{ animationDelay: "2.5s" }}>
            <img src={r6}alt="Nusa Penida" />
            <div className="deal-info">
              <h4>Nusa Penida, Indonesia</h4>
              <p>$840-$950</p>
              <button>Book Now</button>
            </div>
          </div>
        </div>
      

      {/* Popular Lodges */}
      <section className="lodges animated-fadeIn" style={{ animationDelay: "2.7s" }}>
        <div className="section-header">
          <h2>Most Popular Lodges Around the World</h2>
          <button className="see-all">See All</button>
        </div>
        <div className="lodges-grid">
          <div className="lodge-card animated-fadeInUp" style={{ animationDelay: "2.8s" }}>
            <img src={r7} alt="Villa Pondok Indah" />
            <div>
              <h4>Villa Pondok Indah</h4>
              <p>$640-$850</p>
              <button>Book Now</button>
            </div>
          </div>
          <div className="lodge-card animated-fadeInUp" style={{ animationDelay: "2.9s" }}>
            <img src={r8} alt="Villa Pondok Tanjung" />
            <div>
              <h4>Villa Pondok Tanjung</h4>
              <p>$440-$530</p>
              <button>Book Now</button>
            </div>
          </div>
          <div className="lodge-card animated-fadeInUp" style={{ animationDelay: "3.0s" }}>
            <img src={r9} alt="Bali Patihir Residence" />
            <div>
              <h4>Bali Patihir Residence</h4>
              <p>$840-$950</p>
              <button>Book Now</button>
            </div>
          </div>
          <div className="lodge-card animated-fadeInUp" style={{ animationDelay: "3.1s" }}>
            <img src={r10} alt="Uluwatu Cliff Residence" />
            <div>
              <h4>Uluwatu Cliff Residence</h4>
              <p>$780-$950</p>
              <button>Book Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq animated-fadeInUp" style={{ animationDelay: "3.3s" }}>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-list">
          <details open>
            <summary>How did I book a trip on Magnolia?</summary>
            <p>After selecting your preferred trip and package, simply follow the on-screen prompts to select your dates, number of travelers, and complete the booking process. The payment process is simple and secure, ensuring a seamless getaway, no matter your booking.</p>
          </details>
          <details>
            <summary>Does Magnolia offer travel insurance?</summary>
            <p>Yes, we offer comprehensive travel insurance options to protect your trip investment.</p>
          </details>
          <details>
            <summary>Does Magnolia provide travel recommendations?</summary>
            <p>Our team curates top recommendations for every destination to ensure you enjoy the best experiences.</p>
          </details>
          <details>
            <summary>Do you offer discount for group booking?</summary>
            <p>Group bookings enjoy special discounts. Contact our support for more information.</p>
          </details>
          <details>
            <summary>Can I cancel or reschedule my trip?</summary>
            <p>Yes, flexible cancellation and rescheduling options are available for most packages.</p>
          </details>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta animated-fadeIn" style={{ animationDelay: "3.6s" }}>
        <div className="cta-content">
          <h2>Get Ready Your Thrilling Journey Into Nature Today</h2>
          <p>Book today & immerse yourself in mesmerizing nature!</p>
          <button>Get Started Now</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer animated-fadeInUp" style={{ animationDelay: "3.8s" }}>
        <div className="footer-content">
          <div>
            <div className="logo">Magnolia</div>
            <p>Contact our travel experts:</p>
            <p>support@magnolia.com</p>
          </div>
          <div className="footer-links">
            <div>
              <h4>Support</h4>
              <a href="#">Contact Us</a>
              <a href="#">FAQ</a>
              <a href="#">Help Center</a>
            </div>
            <div>
              <h4>Company</h4>
              <a href="#">About</a>
              <a href="#">Careers</a>
              <a href="#">Blog</a>
            </div>
            <div>
              <h4>Legal</h4>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Use</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Copyright © Magnolia 2025</span>
          <div className="social-icons">
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
            <a href="#">YouTube</a>
          </div>
        </div>
      </footer>
  </section>
    </div>
    
  );
};

export default Home;