import React, { useState } from "react";
import "./flight.css";

const Flight = () => {
  const [from, setFrom] = useState("India (IN)");
  const [to, setTo] = useState("");
  const [depart, setDepart] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [travellers, setTravellers] = useState("1 Adult, Economy");
  const [addNearbyFrom, setAddNearbyFrom] = useState(false);
  const [addNearbyTo, setAddNearbyTo] = useState(false);
  const [directFlights, setDirectFlights] = useState(false);

  const [flights, setFlights] = useState([]);

  const handleSearch = async () => {
    const res = await fetch(`http://127.0.0.1:8000/flights?from_place=${from}&to_place=${to}`);
    const data = await res.json();
    setFlights(data);
  };

  const handleBook = async (flight) => {
    const name = prompt("Enter your name:");
    const email = prompt("Enter your email:");

    const res = await fetch("http://127.0.0.1:8000/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        flight_id: flight.id,
        from_place: from,
        to_place: to,
        name,
        email,
      }),
    });

    const result = await res.json();
    alert(result.message);
  };

  return (
    <div className="flight-search-bg">
      <div className="flight-search-header">
        {/* You can add header content here if needed */}
      </div>
      <h1 className="flight-search-title">
        Millions of cheap flights. One simple search.
      </h1>
      <br />
      <br />
      <br />
      <br />
      <div className="flight-search-form">
        <div className="input-group">
          <input
            type="text"
            value={from}
            onChange={e => setFrom(e.target.value)}
            placeholder="From"
            className="from-input"
          />
          <button className="swap-btn" title="Swap Origin/Destination" onClick={() => {
            const temp = from;
            setFrom(to);
            setTo(temp);
          }}>
            ↔️
          </button>
          <input
            type="text"
            value={to}
            onChange={e => setTo(e.target.value)}
            placeholder="To"
            className="to-input"
          />
          <input
            type="date"
            value={depart}
            onChange={e => setDepart(e.target.value)}
            className="date-input"
            placeholder="Depart"
          />
          <input
            type="date"
            value={returnDate}
            onChange={e => setReturnDate(e.target.value)}
            className="date-input"
            placeholder="Return"
          />
          <input
            type="text"
            value={travellers}
            onChange={e => setTravellers(e.target.value)}
            className="travellers-input"
            placeholder="Travellers and cabin class"
          />
          <button className="search-btn" onClick={handleSearch}>Search</button>
        </div>

        <div className="checkbox-row">
          <label>
            <input
              type="checkbox"
              checked={addNearbyFrom}
              onChange={() => setAddNearbyFrom(!addNearbyFrom)}
            />
            Add nearby airports
          </label>
          <label>
            <input
              type="checkbox"
              checked={addNearbyTo}
              onChange={() => setAddNearbyTo(!addNearbyTo)}
            />
            Add nearby airports
          </label>
          <label>
            <input
              type="checkbox"
              checked={directFlights}
              onChange={() => setDirectFlights(!directFlights)}
            />
            Direct flights
          </label>
        </div>

        {/* 🎯 Flight Results Section */}
        {flights.length > 0 && (
          <div style={{ marginTop: "30px" }}>
            <h2>Available Flights</h2>
            <ul>
              {flights.map((flight) => (
                <li key={flight.id} style={{ marginBottom: "10px" }}>
                  ✈️ <strong>{flight.name}</strong> – {flight.from_place} ➡ {flight.to_place} – ₹{flight.price}
                  <button
                    style={{
                      marginLeft: "10px",
                      padding: "6px 16px",
                      borderRadius: "6px",
                      background: "#1870f4",
                      color: "#fff",
                      border: "none",
                      cursor: "pointer",
                    }}
                    onClick={() => handleBook(flight)}
                  >
                    Book
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Flight;
