import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./itinerarypage.css";

import d1 from "./d1.jpg"; import d2 from "./d2.jpg"; import d3 from "./d3.jpg";
import d4 from "./d4.jpg"; import d5 from "./d5.jpg"; import d6 from "./d6.jpg";
import d7 from "./d7.jpg"; import d8 from "./d8.jpg"; import d9 from "./d9.jpg"; import d10 from "./d10.jpg";

import raj from "./raj.jpg";
import j1 from "./j1.jpg"; import j2 from "./j2.jpg"; import j3 from "./j3.jpg";
import j4 from "./j4.jpg"; import j5 from "./j5.jpg"; import j6 from "./j6.jpg";
import j7 from "./j7.jpg"; import j8 from "./j8.jpg"; import j9 from "./j9.jpg";

import m1 from "./m1.jpg"; import m2 from "./m2.jpg"; import m3 from "./m3.jpg";
import m4 from "./m4.jpg"; import m5 from "./m5.jpg"; import m6 from "./m6.jpg";
import m7 from "./m7.jpg"; import m8 from "./m8.jpg"; import m9 from "./m9.jpg"; import m10 from "./m10.jpg";

import k1 from "./k1.jpg"; import k2 from "./k2.jpg"; import k3 from "./k3.jpg";
import k4 from "./k4.jpg"; import k5 from "./k5.jpg"; import k6 from "./k6.jpg";
import k7 from "./k7.jpg"; import k8 from "./k8.jpg"; import k9 from "./k9.jpg"; import k10 from "./k10.jpg";

import n1 from "./n1.jpg"; import n2 from "./n2.jpg"; import n3 from "./n3.jpg";
import n4 from "./n4.jpg"; import n5 from "./n5.jpg"; import n6 from "./n6.jpg";
import n7 from "./n7.jpg"; import n8 from "./n8.jpg"; import n9 from "./n9.jpg"; import n10 from "./n10.jpg";

import p1 from "./p1.jpg"; import p2 from "./p2.jpg"; import p3 from "./p3.jpg";
import p4 from "./p4.jpg"; import p5 from "./p5.jpg"; import p6 from "./p6.jpg";
import p7 from "./p7.jpg"; import p8 from "./p8.jpg"; import p9 from "./p9.jpg"; import p10 from "./p10.jpg";

const data = {
  dubai: {
    name: "Dubai",
    img: d1,
    overview: "Dubai – where futuristic skyscrapers meet golden deserts. Home to the world's tallest building, luxury shopping malls, man-made islands, and endless desert adventures. Perfect mix of ultra-modern luxury and Arabian culture.",
    places: [
      { name: "Burj Khalifa", rating: 4.8, reviews: "98K+", img: d2 },
      { name: "Dubai Mall & Fountain", rating: 4.7, reviews: "76K+", img: d3 },
      { name: "Palm Jumeirah", rating: 4.6, reviews: "45K+", img: d4 }
    ],
    food: [
      { name: "La Petite Maison", rating: 4.7, img: d5 },
      { name: "Coya Dubai", rating: 4.8, img: d6 },
      { name: "Trèsind Studio", rating: 4.9, img: d7 }
    ],
    hotels: [
      { name: "Burj Al Arab", rating: 5.0, price: "₹45,000+", img: d8 },
      { name: "Atlantis The Palm", rating: 4.9, price: "₹28,000+", img: d9 },
      { name: "Raffles The Palm", rating: 4.8, price: "₹35,000+", img: d10 }
    ]
  },

  rajasthan: {
    name: "Rajasthan",
    img: raj,
    overview: "Land of Kings – colorful palaces, massive forts, golden deserts, and royal heritage. Experience camel safaris, stay in palace hotels, witness folk dances, and live like royalty in the heart of India.",
    places: [
      { name: "Amber Fort", rating: 4.5, reviews: "72K+", img: j1 },
      { name: "Mehrangarh Fort", rating: 4.6, reviews: "45K+", img: j2 },
      { name: "Jaisalmer Fort", rating: 4.7, reviews: "32K+", img: j3 }
    ],
    food: [
      { name: "Peshawri", rating: 4.6, img: j4 },
      { name: "Suvarna Mahal", rating: 4.8, img: j5 },
      { name: "Darikhana", rating: 4.5, img: j6 }
    ],
    hotels: [
      { name: "Taj Rambagh Palace", rating: 4.9, price: "₹25,000+", img: j7 },
      { name: "Oberoi Rajvilas", rating: 5.0, price: "₹30,000+", img: j8 },
      { name: "Fairmont Jaipur", rating: 4.8, price: "₹18,000+", img: j9 }
    ]
  },

  miami: {
    name: "Miami",
    img: m1,
    overview: "Art Deco architecture, Cuban vibes, and non-stop nightlife. South Beach parties, street art in Wynwood, luxury yachts, and Latin flavor – Miami is pure energy and style.",
    places: [
      { name: "South Beach", rating: 4.7, reviews: "89K+", img: m2 },
      { name: "Wynwood Walls", rating: 4.6, reviews: "56K+", img: m3 },
      { name: "Vizcaya Museum", rating: 4.8, reviews: "34K+", img: m4 }
    ],
    food: [
      { name: "Joe's Stone Crab", rating: 4.7, img: m5 },
      { name: "Versailles", rating: 4.5, img: m6 },
      { name: "Prime 112", rating: 4.6, img: m7 }
    ],
    hotels: [
      { name: "Faena Hotel", rating: 4.9, price: "₹60,000+", img: m8 },
      { name: "The Setai", rating: 5.0, price: "₹65,000+", img: m9 },
      { name: "1 Hotel South Beach", rating: 4.8, price: "₹55,000+", img: m10 }
    ]
  },

  kerala: {
    name: "Kerala",
    img: k1,
    overview: "God's Own Country – serene backwaters, lush tea plantations, Ayurvedic wellness, and pristine beaches. Houseboat cruises, spicy food, and nature healing – perfect for peace and rejuvenation.",
    places: [
      { name: "Alleppey Backwaters", rating: 4.7, reviews: "65K+", img: k2 },
      { name: "Munnar Tea Gardens", rating: 4.6, reviews: "48K+", img: k3 },
      { name: "Periyar Wildlife", rating: 4.5, reviews: "29K+", img: k4 }
    ],
    food: [
      { name: "Paragon Restaurant", rating: 4.6, img: k5 },
      { name: "Villa Maya", rating: 4.8, img: k6 },
      { name: "Kayees Café", rating: 4.5, img: k7 }
    ],
    hotels: [
      { name: "The Leela Kovalam", rating: 4.9, price: "₹60,000+", img: k8 },
      { name: "Taj Kumarakom", rating: 5.0, price: "₹30,000+", img: k9 },
      { name: "Brunton Boatyard", rating: 4.8, price: "₹30,000+", img: k10 }
    ]
  },

  manali: {
    name: "Manali",
    img: n1,
    overview: "Himalayan paradise – snow-capped mountains, adventure sports, ancient temples, and apple orchards. Paragliding, river rafting, hot springs, and bonfire nights – ultimate hill station escape.",
    places: [
      { name: "Solang Valley", rating: 4.6, reviews: "52K+", img: n2 },
      { name: "Hidimba Temple", rating: 4.5, reviews: "38K+", img: n3 },
      { name: "Rohtang Pass", rating: 4.7, reviews: "41K+", img: n4 }
    ],
    food: [
      { name: "The Lazy Dog", rating: 4.6, img: n5 },
      { name: "Chopsticks", rating: 4.5, img: n6 },
      { name: "Il Forno", rating: 4.7, img: n7 }
    ],
    hotels: [
      { name: "The Himalayan", rating: 4.9, price: "₹15,000+", img: n8 },
      { name: "Holiday Heights", rating: 4.8, price: "₹12,000+", img: n9 },
      { name: "Sterling Manali", rating: 4.7, price: "₹10,000+", img: n10 }
    ]
  },

  poland: {
    name: "Poland",
    img: p1,
    overview: "Europe’s hidden gem – medieval castles, WWII history, charming old towns, and stunning mountains. Rich culture, delicious pierogi, affordable luxury, and deep historical experience.",
    places: [
      { name: "Wawel Castle", rating: 4.7, reviews: "89K+", img: p2 },
      { name: "Auschwitz-Birkenau", rating: 4.6, reviews: "76K+", img: p3 },
      { name: "Wieliczka Salt Mine", rating: 4.8, reviews: "65K+", img: p4 }
    ],
    food: [
      { name: "Bez Gwiazdek", rating: 4.8, img: p5 },
      { name: "Dyletanci", rating: 4.7, img: p6 },
      { name: "Butchery & Wine", rating: 4.6, img: p7 }
    ],
    hotels: [
      { name: "Raffles Europejski", rating: 5.0, price: "₹90,000+", img: p8 },
      { name: "Hotel Bristol", rating: 4.9, price: "₹95,000+", img: p9 },
      { name: "InterContinental", rating: 4.8, price: "96,000+", img: p10 }
    ]
  }
};

function ItineraryPage() {
  const { place } = useParams();
  const navigate = useNavigate();
  const info = data[place];

  if (!info) {
    return <div style={{padding: "100px", textAlign: "center", fontSize: "2rem", color: "red"}}>Destination Not Found</div>;
  }

  return (
    <div className="itinerary-main">
      <button className="back-btn" onClick={() => navigate("/home")}>Back</button>
      
      <div className="hero-banner">
        <img src={info.img} alt={info.name} />
        <h1>{info.name}</h1>
      </div>

      <div className="content">
        <p className="overview">{info.overview}</p>

        <section className="itinerary-section">
          <h2>Top Places to Visit</h2>
          <div className="places-grid">
            {info.places.map((p, i) => (
              <div key={i} className="place-card">
                <img src={p.img} alt={p.name} />
                <h3>{p.name}</h3>
                <div className="rating">★★★★★ {p.rating} {p.reviews && `(${p.reviews})`}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="itinerary-section">
          <h2>Best Places to Eat</h2>
          <div className="places-grid">
            {info.food.map((p, i) => (
              <div key={i} className="place-card">
                <img src={p.img} alt={p.name} />
                <h3>{p.name}</h3>
                <div className="rating">★★★★★ {p.rating}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="itinerary-section">
          <h2>Places to Stay</h2>
          <div className="places-grid">
            {info.hotels.map((h, i) => (
              <div key={i} className="place-card">
                <img src={h.img} alt={h.name} />
                <h3>{h.name}</h3>
                <div className="rating">★★★★★ {h.rating} • {h.price}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default ItineraryPage;