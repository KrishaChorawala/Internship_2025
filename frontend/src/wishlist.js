import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./wishlist.css";

const Wishlist = () => {
  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loginData"));
    if (!loggedUser) {
      navigate("/login");
      return;
    }
    setUser(loggedUser);

    const saved = JSON.parse(localStorage.getItem(`wishlist_${loggedUser.email}`)) || [];
    setWishlist(saved);
  }, [navigate]);

  const removeTrip = (id) => {
    const updated = wishlist.filter((trip) => trip.id !== id);
    setWishlist(updated);
    localStorage.setItem(`wishlist_${user.email}`, JSON.stringify(updated));
  };

  return (
    <div className="wishlist-page">
      <div className="wishlist-header">
        <button className="back-arrow" onClick={() => navigate(-1)}>
          Back
        </button>
        <h1>My Wishlist</h1>
      </div>

      {wishlist.length === 0 ? (
        <div className="empty-state">
          <h2>Your wishlist is empty</h2>
          <p>Save your dream trips here</p>
          <button onClick={() => navigate("/home")} className="explore-btn">
            Start Planning
          </button>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((trip) => (
            <div key={trip.id} className="wish-card">
              <div className="icon">📍</div>
              <div className="content">
                <h3>{trip.place}</h3>

                <div className="buttons">
                  <button
                    className="view-btn"
                    onClick={() =>
                      navigate("/result", {
                        state: {
                          answer: JSON.stringify({ days: trip.days }),
                          place: trip.place,
                        },
                      })
                    }
                  >
                    View Itinerary
                  </button>
                  <button className="remove-btn" onClick={() => removeTrip(trip.id)}>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;