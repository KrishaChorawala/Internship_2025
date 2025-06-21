import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Calendar from './Calendar';
import { selectedHotel, hotelCards } from './data';
import './dashboard.css';

export default function Dashboard() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('Popular');

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-header">
          <h2>Hey Watson !!!</h2>
          <input
            className="dashboard-search"
            type="text"
            placeholder="Search Hotels..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="tab-controls">
          {['Recommended', 'Popular', 'Favored'].map((tab) => (
            <button
              key={tab}
              className={`tab-button ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="hotel-cards">
          {hotelCards
            .filter((card) =>
              card.title.toLowerCase().includes(search.toLowerCase())
            )
            .map((card, idx) => (
              <div key={idx} className="hotel-card">
                <img src={card.image} alt={card.title} className="hotel-card-img" />
                <div className="hotel-card-info">
                  <h4>{card.title}</h4>
                  <p>{card.subtitle}</p>
                </div>
              </div>
            ))}
        </div>
      </main>

      <aside className="dashboard-right">
        <div className="selected-hotel">
          <img src={selectedHotel.image} alt="Selected Hotel" className="main-hotel" />
          <div className="thumbs">
            {selectedHotel.thumbnails.map((src, i) => (
              <img key={i} src={src} alt="Thumb" className="thumb-img" />
            ))}
          </div>
          <h4>{selectedHotel.title}</h4>
          <p>{selectedHotel.description}</p>

          <div className="location-box">
            <strong>Location</strong>
            <p>{selectedHotel.location}</p>
            <img src={selectedHotel.graph} alt="Location Graph" className="location-graph" />
          </div>
        </div>

        <Calendar />
      </aside>
    </div>
  );
}