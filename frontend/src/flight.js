import React, { useState } from "react";
import "./flight.css";

const Flight = () => {
  const [from, setFrom] = useState("Delhi");
  const [to, setTo] = useState("");
  const [depart, setDepart] = useState("");
  const [returnDate, setReturnDate] = useState("");

  // Passenger states
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [cabinClass, setCabinClass] = useState("Economy");
  const [showPassengerDropdown, setShowPassengerDropdown] = useState(false);

  const [flights, setFlights] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const totalPassengers = adults + children + infants;
  const passengerText = `${totalPassengers} Traveller${totalPassengers > 1 ? "s" : ""}, ${cabinClass}`;

  const handleSearch = async () => {
    if (!from || !to) {
      alert("Please enter both From and To cities");
      return;
    }

    setHasSearched(true);
    try {
      const res = await fetch(
        `http://127.0.0.1:8000/flights?from_place=${from}&to_place=${to}`
      );
      const data = await res.json();
      setFlights(data);
    } catch (err) {
      alert("Cannot connect to server. Is FastAPI running?");
    }
  };

  const handleBook = async (flight) => {
    const name = prompt("Enter your name:");
    const email = prompt("Enter your email:");

    if (!name || !email) {
      alert("Name and email are required!");
      return;
    }

    const flightId = flight.id;

    if (!flightId) {
      alert("Flight ID missing! Something went wrong.");
      console.error("Flight object:", flight);
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          flight_id: flightId,                    
          from_place: flight.from_place,
          to_place: flight.to_place,
          name: name,
          email: email,
          adults: adults,
          children: children,
          infants: infants,
          travel_class: cabinClass,         
        }),
      });

      const result = await response.json();

      if (response.ok) {
        alert("SUCCESS: " + result.message);
      } else {
        alert("Failed: " + (result.detail || "Try again"));
      }
    } catch (err) {
      alert("Server not responding. Is `uvicorn flight_api:app --reload` running?");
    }
  };

  return (
    <div className="flight-search-bg">
      <h1 className="flight-search-title">
        Millions of cheap flights. One simple search.
      </h1>

      <div className="flight-search-form">
        <div className="input-group">
          <input
            type="text"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            placeholder="From (e.g. Delhi)"
            className="from-input"
          />

          <button
            className="swap-btn"
            onClick={() => {
              const temp = from;
              setFrom(to);
              setTo(temp);
            }}
          >
            Swap
          </button>

          <input
            type="text"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            placeholder="To (e.g. Mumbai)"
            className="to-input"
          />

          <input
            type="date"
            value={depart}
            onChange={(e) => setDepart(e.target.value)}
            className="date-input"
          />

          <input
            type="date"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            className="date-input"
          />

          <div className="traveller-selector">
            <input
              type="text"
              value={passengerText}
              readOnly
              className="travellers-input"
              onClick={() => setShowPassengerDropdown(!showPassengerDropdown)}
            />

            {showPassengerDropdown && (
              <div className="passenger-dropdown">
                <div className="passenger-row">
                  <div><strong>Adults (12+)</strong></div>
                  <div className="counter">
                    <button onClick={() => adults > 1 && setAdults(adults - 1)}>-</button>
                    <span>{adults}</span>
                    <button onClick={() => setAdults(adults + 1)}>+</button>
                  </div>
                </div>

                <div className="passenger-row">
                  <div><strong>Children (2–11)</strong></div>
                  <div className="counter">
                    <button onClick={() => children > 0 && setChildren(children - 1)}>-</button>
                    <span>{children}</span>
                    <button onClick={() => setChildren(children + 1)}>+</button>
                  </div>
                </div>

                <div className="passenger-row">
                <div><strong>Infants (under 2)</strong></div>                  
                <div className="counter">
                    <button onClick={() => infants > 0 && setInfants(infants - 1)}>-</button>
                    <span>{infants}</span>
                    <button onClick={() => infants < adults && setInfants(infants + 1)}>+</button>
                  </div>
                </div>

                <div className="class-selector">
                  <strong>Cabin Class</strong>
                  <select value={cabinClass} onChange={(e) => setCabinClass(e.target.value)}>
                    <option>Economy</option>
                    <option>Premium Economy</option>
                    <option>Business</option>
                    <option>First Class</option>
                  </select>
                </div>

                <button className="done-btn" onClick={() => setShowPassengerDropdown(false)}>
                  Done
                </button>
              </div>
            )}
          </div>

          <button className="search-btn" onClick={handleSearch}>
            Search Flights
          </button>
        </div>

        {hasSearched && flights.length > 0 ? (
          <div className="results-section">
            <h2>Available Flights</h2>
            {flights.map((flight) => (
              <div key={flight.id} className="flight-card">
                <div>
                  <strong>{flight.name}</strong>
                  <br />
                  {flight.from_place} → {flight.to_place}
                  <br />
                  <span style={{ fontSize: "1.8rem", color: "#14739bff" }}>
                    ₹{flight.price}
                  </span>
                </div>
                <button
                  className="book-btn"
                  onClick={() => handleBook(flight)}
                >
                  Book Now
                </button>
              </div>
            ))}
          </div>
        ) : hasSearched ? (
          <p style={{ color: "#ff6b6b", textAlign: "center", marginTop: "40px" }}>
            No flights found.
          </p>
        ) : null}
      </div>
    </div>
  );
};

export default Flight;