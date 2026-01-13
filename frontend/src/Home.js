import React, { useState, useRef, useEffect } from "react";  // ← useEffect added
import { useNavigate } from "react-router-dom";
import "./Home.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import r1 from "./r1.jpg";
import r2 from "./r2.jpg";
import r4 from "./r4.jpg";
import r5 from "./r5.jpg";
import r6 from "./r6.jpg";
import r7 from "./r7.jpg";
import r8 from "./r8.jpg";
import r9 from "./r9.jpg";
import r10 from "./r10.jpg";
import d1 from "./d1.jpg";
import raj from "./raj.jpg";
import m1 from "./m1.jpg";
import k1 from "./k1.jpg";
import n1 from "./n1.jpg";
import p1 from "./p1.jpg";

function Home() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [travelDays, setTravelDays] = useState("");
  const [Months, setMonths] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("Travel");

  const searchRef = useRef(null);
  const bannerRef = useRef(null);

  useEffect(() => {
  let hasUserScrolledToBottom = false;

  const handleScroll = () => {
    const scrolledToBottom = 
      window.innerHeight + window.scrollY >= document.body.offsetHeight - 400;

    if (scrolledToBottom && !hasUserScrolledToBottom) {
      hasUserScrolledToBottom = true;
      document.body.classList.add("chat-unlocked");
    }
  };

  window.addEventListener("scroll", handleScroll);
  handleScroll(); 

  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    const isLoggedIn = !!localStorage.getItem("loginData");
    if (!isLoggedIn) {
      toast.info("Please login to search for itineraries.", { autoClose: 1500 });
      setTimeout(() => {
        navigate("/login");
      }, 1500);
      return;
    }

    setLoading(true);

    const query = `Suggest travel options for:
      Location: ${destination || "anywhere"},
      Number of travel days: ${travelDays || "any"},
      Months: ${Months || "any"},
      Category: ${activeTab}.
      Please recommend best destinations, packages, and tips.`;

    try {
      const response = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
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

      <header className="navbar">
        <div className="logo">TripSero</div>
        <div className="navbar-right">
          <div className="navbar-links">
            <a onClick={() => navigate("/About")}>About</a>
            <a onClick={() => navigate("/Services")}>Services</a>
            <a onClick={() => navigate("/")}>Home</a>
          </div>
        </div>
      </header>

     
      <section className="hero animated-hero" ref={searchRef}>
        <div className="hero-content animated-fadeInUp">
          <h1>Adventure Starts Here – Travel Beyond Limits!</h1>
          <p>
            Dare to explore the unknown, uncover hidden gems, and create memories that last a lifetime. 
            Your next great story begins with a single step.
          </p>
        </div>

        <form className="rectangular-search-box animated-fadeInUp" style={{ animationDelay: "1.2s" }} onSubmit={handleSearch}>
          <div className="tab-group">
            <button type="button" className={`tab ${activeTab === "Travel" ? "active" : ""}`} onClick={() => setActiveTab("Travel")}>
              Itinerary
            </button>
            <button type="button" className={`tab ${activeTab === "Flight" ? "active" : ""}`} onClick={() => { setActiveTab("Flight"); navigate("/flight"); }}>
              Flight
            </button>
            <button type="button" className={`tab ${activeTab === "Wishlist" ? "active" : ""}`} onClick={() => { setActiveTab("Wishlist"); navigate("/wishlist"); }}>
              Wishlist
            </button>
          </div>

          <div className="search-rectangle">
            <input type="text" placeholder="Where to go?" value={destination} onChange={e => setDestination(e.target.value)} className="rectangle-input" />
            <input type="number" placeholder="How many days?" value={travelDays} onChange={e => setTravelDays(e.target.value)} className="rectangle-input" />
            <select value={Months} onChange={e => setMonths(e.target.value)} className="rectangle-input">
              <option value="">Pick a month</option>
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

          <button type="submit" className="launch-btn" disabled={loading}>
            {loading ? "Launching..." : "Launch Adventure"}
          </button>
        </form>
      </section>

      <section className="destinations-section">
        <div className="destinations-header">
          <h2>Choose Your Dream Destination</h2>
        </div>
        <div className="destinations-grid">
          {[
            { name: "Dubai", img: d1, link: "dubai" },
            { name: "Rajasthan", img: raj, link: "rajasthan" },
            { name: "Miami", img: m1, link: "miami" },
            { name: "Kerala", img: k1, link: "kerala" },
            { name: "Manali", img: n1, link: "manali" },
            { name: "Poland", img: p1, link: "poland" }
          ].map((dest) => (
            <div key={dest.link} className="dest-card" onClick={() => navigate(`/itinerary/${dest.link}`)}>
              <img src={dest.img} alt={dest.name} />
              <div className="dest-label">{dest.name}</div>
            </div>
          ))}
        </div>
      </section>


<section className="angled-banner" ref={bannerRef}>
  <div className="banner-content">
    <div className="banner-accent"></div>
    <h2>Where to next?</h2>
    <p>Tell us your vibe · 5 seconds · magic happens</p>

    <div style={{ display: "flex", gap: 18, justifyContent: "center", marginTop: 14 }}>
      <button
        onClick={() => searchRef.current.scrollIntoView({ behavior: "smooth" })}
        aria-label="start-now"
      >
        Start Now – It's Free
      </button>

      <button
        onClick={() => navigate("/localtips")}
        aria-label="get-local-tips"
style={{
  background: "transparent",
  color: "white",
  border: "3px solid white",
  padding: "30px 120px",
  fontSize: "1.7rem",
  fontWeight: "bold",           
  borderRadius: "60px",
  cursor: "pointer",
  transition: "all 0.3s ease",  
}}
onMouseEnter={(e) => {
  e.currentTarget.style.background = "white";
  e.currentTarget.style.color = "#022041";   
}}
onMouseLeave={(e) => {
  e.currentTarget.style.background = "transparent";
  e.currentTarget.style.color = "white";
}}
      >
        Get Local Tips
      </button>
    </div>

  </div>
  <div className="banner-decoration"></div>
</section>


      <ToastContainer />
    </div>
  );
}

export default Home;