import React, { useState } from 'react';
import "./destination.css";
import r1 from "./r1.jpg";
import r2 from "./r2.jpg";
import r4 from "./r4.jpg";
import r5 from "./r5.jpg";
import r6 from "./r6.jpg";

const destinations = [
  {
    img: r1,
    title: "Santorini, Greece",
    desc: "Pristine white buildings, blue domes, and breathtaking sunsets over the Aegean Sea.",
    tag: "Romantic"
  },
  {
    img: r2,
    title: "Kyoto, Japan",
    desc: "Ancient temples, cherry blossoms, and tranquil bamboo forests.",
    tag: "Cultural"
  },
  {
    img: r4,
    title: "Banff, Canada",
    desc: "Snow-capped mountains, turquoise lakes, and endless hiking trails.",
    tag: "Adventure"
  },
  {
    img: r5,
    title: "Bali, Indonesia",
    desc: "Lush rice terraces, volcanic mountains, and vibrant beach life.",
    tag: "Tropical"
  },
  {
    img: r6,
    title: "Cappadocia, Turkey",
    desc: "Unique rock formations, cave hotels, and magical hot-air balloon rides.",
    tag: "Unique"
  },
  {
    img: r1,
    title: "Santorini, Greece",
    desc: "Pristine white buildings, blue domes, and breathtaking sunsets over the Aegean Sea.",
    tag: "Romantic"
  },
  {
    img: r2,
    title: "Kyoto, Japan",
    desc: "Ancient temples, cherry blossoms, and tranquil bamboo forests.",
    tag: "Cultural"
  },
  {
    img: r4,
    title: "Banff, Canada",
    desc: "Snow-capped mountains, turquoise lakes, and endless hiking trails.",
    tag: "Adventure"
  },
  {
    img: r5,
    title: "Bali, Indonesia",
    desc: "Lush rice terraces, volcanic mountains, and vibrant beach life.",
    tag: "Tropical"
  },
  {
    img: r6,
    title: "Cappadocia, Turkey",
    desc: "Unique rock formations, cave hotels, and magical hot-air balloon rides.",
    tag: "Unique"
  }
  
];

function Destination() {
    const [search, setSearch] = useState('');
  return (
    <div className="destination-page">
      <div className="destination-hero">
        <div className="destination-hero-overlay">
          <h1>Explore Unique Destinations</h1>
          <p>Find your next adventure in the world’s most beautiful places.</p>
        </div>
      </div>
      <input
            className="dashboard-search"
            type="text"
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
      <section className="destination-cards-section">
        <h2>Top Picks For You</h2>
        <div className="destination-cards">
          {destinations.map((dest, idx) => (
            <div className="destination-card" key={idx}>
              <div className="image-wrapper">
                <img src={dest.img} alt={dest.title} />
                <span className="tag">{dest.tag}</span>
              </div>
              <div className="destination-info">
                <h3>{dest.title}</h3>
                <p>{dest.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Destination;