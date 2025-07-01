import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Home.css";
import { user, featured, popularPlaces, myDestinations } from "./data";
import r1 from "./r1.jpg";
import r2 from "./r2.jpg";
import r4 from "./r4.jpg";
import r5 from "./r5.jpg";
import r6 from "./r6.jpg";
import r7 from "./r7.jpg";
import r8 from "./r8.jpg";
import r9 from "./r9.jpg";
import r10 from "./r10.jpg";
import Chatbot from "./chatbot"; // adjust path if needed

function Home() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [travelDays, setTravelDays] = useState("");
  const [Months, setMonths] = useState("");
  const [filters, setFilters] = useState([]);
  const [loading, setLoading] = useState(false);

  const [lightboxImg, setLightboxImg] = useState(null);
  const openLightbox = (src) => setLightboxImg(src);
  const closeLightbox = () => setLightboxImg(null);

  // Filter checkbox handler
  const handleFilterChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setFilters((prev) => [...prev, value]);
    } else {
      setFilters((prev) => prev.filter((f) => f !== value));
    }
  };

  // Search form handler using fetch (no axios), updated for Gemini FastAPI
  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);

    const query = `Suggest travel options for:
      Location: ${destination || "anywhere"},
      Number of travel days: ${travelDays || "any"},
      Months: ${Months || "any"},
      Filters: ${filters.length > 0 ? filters.join(", ") : "none"}.
      Please recommend best destinations, packages, and tips.`;

    try {
      const response = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query })
      });
      if (!response.ok) throw new Error("Server error");
      const data = await response.json();
      setLoading(false);
    navigate("/result", { state: { answer: data.answer, place: destination } });

    } catch (err) {
      setLoading(false);
      navigate("/result", { state: { answer: "Error fetching Gemini AI response." } });
    }
  };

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
            <div className="logo animated-fadeInDown">Tripsero </div>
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
          <form
            className="search-box hero-search animated-fadeInUp"
            style={{ animationDelay: "1.2s" }}
            onSubmit={handleSearch}
          >
            <div className="tab-group">
              <button type="button" className="tab active">Travel</button>
              <button type="button" className="tab">Resort</button>
              <button type="button" className="tab" onClick={() => navigate("/flight")}>Flight</button>
              <button type="button" className="tab" onClick={() => navigate("/destination")}>Destination</button>
            </div>
            <div className="search-fields">
              <input
                type="text"
                placeholder="Location"
                value={destination}
                onChange={e => setDestination(e.target.value)}
              />
              <input
                type="number"
                placeholder="Number of Travel Days"
                value={travelDays}
                onChange={e => setTravelDays(e.target.value)}
              />
            <select value={Months} onChange={e => setMonths(e.target.value)}>
  <option value="">Select Month</option>
  <option value="January">January</option>
  <option value="February">February</option>
  <option value="March">March</option>
  <option value="April">April</option>
  <option value="May">May</option>
  <option value="June">June</option>
  <option value="July">July</option>
  <option value="August">August</option>
  <option value="September">September</option>
  <option value="October">October</option>
  <option value="November">November</option>
  <option value="December">December</option>
</select>

            </div>
            <div className="filters">
              <span>Filters:</span>
              <label>
                <input
                  type="checkbox"
                  value="Best Value"
                  checked={filters.includes("Best Value")}
                  onChange={handleFilterChange}
                /> Best Value
              </label>
              <label>
                <input
                  type="checkbox"
                  value="Top Rated"
                  checked={filters.includes("Top Rated")}
                  onChange={handleFilterChange}
                /> Top Rated
              </label>
              <label>
                <input
                  type="checkbox"
                  value="Affordable"
                  checked={filters.includes("Affordable")}
                  onChange={handleFilterChange}
                /> Affordable
              </label>
              <label>
                <input
                  type="checkbox"
                  value="Luxury"
                  checked={filters.includes("Luxury")}
                  onChange={handleFilterChange}
                /> Luxury
              </label>
            </div>
            <button type="submit" className="search-btn" disabled={loading}>
              {loading ? "Searching..." : "Search Now"}
            </button>
          </form>
        </div>
      </section>

      {/* Best Deals */}
      <section className="deals animated-fadeInUp" style={{ animationDelay: "1.8s" }}>
        <br />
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
              <p>6 Days adventure in Chile </p>
              <div className="tag-row">
                <span className="circle-tag">6 days</span>
                <span className="circle-tag">Chile</span>
              </div>
              <button onClick={() => navigate("/itinerary/chile")}>View itinerary</button>
            </div>
          </div>
          <div className="deal-card animated-fadeInUp" style={{ animationDelay: "2.3s" }}>
            <img src={r2} alt="Nihiwatu" />
            <div className="deal-info">
              <p>5 Days trip  in Poland </p>
              <div className="tag-row">
                <span className="circle-tag">5 days</span>
                <span className="circle-tag">Poland</span>
              </div>
              <button onClick={() => navigate("/itinerary/poland")}>View itinerary</button>
            </div>
          </div>
          <div className="deal-card animated-fadeInUp" style={{ animationDelay: "2.4s" }}>
            <img src={r5} alt="Gili Islands" />
            <div className="deal-info">
              <p>4 Days relaxation trip in Miami </p>
              <div className="tag-row">
                <span className="circle-tag">4 days</span>
                <span className="circle-tag">Miami</span>
              </div>
              <button onClick={() => navigate("/itinerary/miami")}>View itinerary</button>
            </div>
          </div>
          <div className="deal-card animated-fadeInUp" style={{ animationDelay: "2.5s" }}>
            <img src={r6} alt="Nusa Penida" />
            <div className="deal-info">
              <p>7 Days trip in Manali </p>
              <div className="tag-row">
                <span className="circle-tag">7 days</span>
                <span className="circle-tag">Manali</span>
              </div>
              <button onClick={() => navigate("/itinerary/manali")}>View itinerary</button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Lodges */}
      <section className="lodges animated-fadeIn" style={{ animationDelay: "2.7s" }}>
        <div className="lodges-section-bg">
          <div className="lodges-header-bg">
            <h2>Discover More Destinations Around the World</h2>
            <p className="lodges-subtitle">
              From vibrant cities to hidden gems, explore curated destinations with ready-to-go travel plans — making your journey easier and more exciting.
              <button className="see-all">See All</button>
            </p>
          </div>
          <div className="lodges-grid">
            <div className="lodge-card animated-fadeInUp" style={{ animationDelay: "2.8s" }}>
              <img src={r7} alt="Villa Pondok Indah" />
              <div>
                <p>5 Days trip in Rajasthan </p>
                <div className="tag-row">
                  <span className="circle-tag">5 days</span>
                  <span className="circle-tag">Rajasthan</span>
                </div>
                <button onClick={() => navigate("/itinerary/rajasthan")}>View itinerary</button>
              </div>
            </div>
            <div className="lodge-card animated-fadeInUp" style={{ animationDelay: "2.9s" }}>
              <img src={r8} alt="Villa Pondok Tanjung" />
              <div>
                <p>8 Days trip in Kerela </p>
                <div className="tag-row">
                  <span className="circle-tag">8 days</span>
                  <span className="circle-tag">Kerala</span>
                </div>
                <button onClick={() => navigate("/itinerary/kerala")}>View itinerary</button>
              </div>
            </div>
            <div className="lodge-card animated-fadeInUp" style={{ animationDelay: "3.0s" }}>
              <img src={r9} alt="Bali Patihir Residence" />
              <div>
                <p>7 Days trip in Greece </p>
                <div className="tag-row">
                  <span className="circle-tag">7 days</span>
                  <span className="circle-tag">Greece</span>
                </div>
                <button onClick={() => navigate("/itinerary/greece")}>View itinerary</button>
              </div>
            </div>
            <div className="lodge-card animated-fadeInUp" style={{ animationDelay: "3.1s" }}>
              <img src={r10} alt="Uluwatu Cliff Residence" />
              <div>
                <p>6 Days trip in Japan </p>
                <div className="tag-row">
                  <span className="circle-tag">6 days</span>
                  <span className="circle-tag">Japan</span>
                </div>
                <button onClick={() => navigate("/itinerary/japan")}>View itinerary</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq animated-fadeInUp" style={{ animationDelay: "3.3s" }}>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-list">
          <details open>
            <summary>How did I book a trip on Tripsero?</summary>
            <p>After selecting your preferred trip and package, simply follow the on-screen prompts to select your dates, number of travelers, and complete the booking process. The payment process is simple and secure, ensuring a seamless getaway, no matter your booking.</p>
          </details>
          <details>
            <summary>Does Tripsero offer travel insurance?</summary>
            <p>Yes, we offer comprehensive travel insurance options to protect your trip investment.</p>
          </details>
          <details>
            <summary>Does Tripsero provide travel recommendations?</summary>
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
              <Link to="/feedback">Feedback</Link>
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
              <a href="/terms.html">Terms of Use</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Copyright © Tripsero 2025</span>
          <div className="social-icons">
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
            <a href="#">YouTube</a>
          </div>
        </div>
      </footer>
      <Chatbot />
    </div>
  );
}

export default Home;