import React from "react";
import "./itinerary.css";
import { useParams } from "react-router-dom";
import  { useEffect } from "react"; // 🟢 Import useEffect

// itinerary.js

const itineraries = {
  chile: {
    title: "Chile 6-Day Itinerary",
    days: [
      {
        time: "Day 1",
        title: "Arrive in Santiago",
        desc: "Explore Plaza de Armas, admire colonial architecture, and immerse in local Chilean culture by wandering vibrant neighborhoods like Lastarria.",
        activity: "Walk through Bellavista neighborhood, visit the Museo de Bellas Artes, and try Chilean empanadas with pebre salsa.",
        hotel: "Hotel Cumbres Lastarria",
        transport: "Airport taxi + Metro de Santiago",
        weather: "Sunny, 21°C"
      },
      {
        time: "Day 2",
        title: "Valparaíso Visit",
        desc: "Journey to the colorful port city of Valparaíso, known for its street art, bohemian vibe, and steep hills lined with funiculars.",
        activity: "Enjoy a guided street art tour, ride the iconic Ascensores, and have fresh seafood at the harbor.",
        hotel: "Hotel Palacio Astoreca",
        transport: "Bus to Valparaíso",
        weather: "Mild, 19°C"
      },
      {
        time: "Day 3",
        title: "Atacama Desert",
        desc: "Fly north to the Atacama Desert, the driest place on Earth, and witness surreal landscapes including salt flats and geysers.",
        activity: "Visit Valle de la Luna, El Tatio Geysers, and enjoy a sunset over the desert's red-hued rocks.",
        hotel: "Hotel Cumbres San Pedro de Atacama",
        transport: "Flight + local tour bus",
        weather: "Dry and hot, 26°C"
      },
      {
        time: "Day 4",
        title: "Stargazing Night",
        desc: "Explore the vast night skies with some of the clearest views in the world, perfect for astronomy lovers and dreamers.",
        activity: "Tour the ALMA Observatory and use high-powered telescopes to view planets and galaxies.",
        hotel: "Explora Atacama",
        transport: "Hotel transfer",
        weather: "Clear skies, 20°C"
      },
      {
        time: "Day 5",
        title: "Wine Route",
        desc: "Travel to Casablanca Valley, one of Chile’s premier wine-producing regions known for cool-climate white wines.",
        activity: "Wine tasting session at Matetic Vineyard, followed by a tour of the cellar and vineyard on horseback.",
        hotel: "La Casona at Matetic Vineyards",
        transport: "Private driver",
        weather: "Sunny, 22°C"
      },
      {
        time: "Day 6",
        title: "Departure",
        desc: "Enjoy a relaxing morning before heading home, perhaps fitting in a spa session or final souvenir shopping.",
        activity: "Spa treatment or shop at Costanera Center, the largest mall in Latin America.",
        hotel: "N/A",
        transport: "Hotel to airport shuttle",
        weather: "Cloudy, 20°C"
      }
    ]
  },

  poland: {
    title: "Poland 5-Day Itinerary",
    days: [
      {
        time: "Day 1",
        title: "Discover Warsaw",
        desc: "Explore Old Town’s colorful market square, visit the Royal Castle, and take a peaceful stroll through Łazienki Park.",
        activity: "See the Chopin Monument, try traditional pierogi, and browse Polish art galleries and bookstores.",
        hotel: "Hotel Bristol, Warsaw",
        transport: "Taxi + Metro",
        weather: "Cloudy, 17°C"
      },
      {
        time: "Day 2",
        title: "Travel to Krakow",
        desc: "Ride a scenic train to Krakow and explore the historic Wawel Castle and the vibrant Jewish quarter of Kazimierz.",
        activity: "Take a guided Old Town walking tour, visit St. Mary's Basilica, and enjoy Polish street food.",
        hotel: "Hotel Copernicus",
        transport: "Train from Warsaw to Krakow",
        weather: "Sunny, 19°C"
      },
      {
        time: "Day 3",
        title: "Auschwitz Memorial",
        desc: "Take a profound and emotional journey to Auschwitz-Birkenau, the former Nazi concentration and extermination camp.",
        activity: "Participate in a full-day guided tour with museum exhibits and stories of survivors.",
        hotel: "PURO Kraków Kazimierz",
        transport: "Tour bus",
        weather: "Mild, 18°C"
      },
      {
        time: "Day 4",
        title: "Zakopane Escape",
        desc: "Head to the Tatra Mountains and enjoy nature, highland culture, and wooden villas in the alpine town of Zakopane.",
        activity: "Ride the Gubałówka funicular, taste smoked Oscypek cheese, and explore Krupówki Street.",
        hotel: "Aries Hotel & Spa",
        transport: "Bus to Zakopane",
        weather: "Cool, 14°C"
      },
      {
        time: "Day 5",
        title: "Back to Warsaw",
        desc: "Return to Warsaw for some relaxation, shopping, or a final cultural excursion before departure.",
        activity: "Explore Wilanów Palace, shop at Złote Tarasy Mall, and enjoy an evening café with a view of the Palace of Culture.",
        hotel: "N/A",
        transport: "Train back to Warsaw",
        weather: "Cloudy, 16°C"
      }
    ]
  },

  miami: {
    title: "Miami 4-Day Itinerary",
    days: [
      {
        time: "Day 1",
        title: "Welcome to Miami",
        desc: "Start your beach holiday in Miami with sun, sand, and palm trees lining the iconic South Beach.",
        activity: "Soak in the sun at South Beach, explore Ocean Drive’s Art Deco buildings, and dine at a rooftop lounge.",
        hotel: "Loews Miami Beach Hotel",
        transport: "Airport shuttle",
        weather: "Sunny, 31°C"
      },
      {
        time: "Day 2",
        title: "Art & Culture",
        desc: "Explore the city's vibrant art and design scene, from graffiti walls to cutting-edge museums.",
        activity: "Visit Wynwood Walls, Pérez Art Museum, and the Design District’s boutiques.",
        hotel: "The Betsy Hotel, South Beach",
        transport: "Uber and walking",
        weather: "Partly cloudy, 30°C"
      },
      {
        time: "Day 3",
        title: "Nature Day",
        desc: "Escape the city and dive into the wild beauty of the Florida Everglades with a thrilling boat tour.",
        activity: "Take an airboat ride, spot alligators and exotic birds, and enjoy a local Cuban lunch.",
        hotel: "Kimpton EPIC Hotel",
        transport: "Tour bus",
        weather: "Humid, 32°C"
      },
      {
        time: "Day 4",
        title: "Shopping & Departure",
        desc: "Wrap up your trip with beachfront brunch, souvenir hunting, and a stroll through Bayside Marketplace.",
        activity: "Shop local crafts, enjoy ocean views, and grab last-minute snacks from Lincoln Road Mall.",
        hotel: "N/A",
        transport: "Hotel to airport taxi",
        weather: "Hot, 33°C"
      }
    ]
  },

  manali: {
    title: "Manali 7-Day Itinerary",
    days: Array.from({ length: 7 }, (_, i) => ({
      time: `Day ${i + 1}`,
      title: `Manali Exploration - Day ${i + 1}`,
      desc: `Experience the charm of the Himalayas through picturesque views, adventurous sports, and cozy mountain cafés on day ${i + 1}.`,
      activity: `Take a cab to Solang Valley for paragliding and ziplining, then visit Hidimba Devi Temple surrounded by deodar forests. Wrap up with a bonfire dinner at a hillside restaurant.`,
      hotel: "The Himalayan, Manali",
      transport: "Cab service + walking",
      weather: "Cool and pleasant, 17°C"
    }))
  },

  rajasthan: {
    title: "Rajasthan 5-Day Itinerary",
    days: [
      {
        time: "Day 1",
        title: "Jaipur Arrival",
        desc: "Step into the royal city of Jaipur and experience the vibrant streets and majestic palaces of the Pink City.",
        activity: "Explore City Palace, Hawa Mahal, and the bustling Bapu Bazaar for colorful textiles.",
        hotel: "Samode Haveli",
        transport: "Cab from airport",
        weather: "Hot, 36°C"
      },
      {
        time: "Day 2",
        title: "Amer Fort & More",
        desc: "Dive into Rajasthan’s rich history with majestic forts and cultural performances.",
        activity: "Tour Amer Fort on elephant back, attend a light and sound show, and enjoy a Rajasthani thali dinner.",
        hotel: "Rambagh Palace",
        transport: "Cab",
        weather: "Sunny, 38°C"
      },
      {
        time: "Day 3",
        title: "Jodhpur",
        desc: "Visit the enchanting Blue City and admire its magnificent forts and traditional houses.",
        activity: "Explore Mehrangarh Fort, Jaswant Thada, and enjoy street shopping near Clock Tower market.",
        hotel: "RAAS Jodhpur",
        transport: "Train from Jaipur",
        weather: "Dry, 35°C"
      },
      {
        time: "Day 4",
        title: "Udaipur",
        desc: "Known as the Venice of the East, Udaipur charms with lakes, palaces, and romantic views.",
        activity: "Enjoy a boat ride on Lake Pichola, visit Jag Mandir Island, and dine by candlelight near the water.",
        hotel: "Taj Lake Palace",
        transport: "Car transfer",
        weather: "Pleasant, 32°C"
      },
      {
        time: "Day 5",
        title: "Return",
        desc: "Shop for souvenirs, crafts, and blue pottery before bidding farewell to the royal state.",
        activity: "Visit local bazaars in Jaipur and take home authentic block-printed fabrics.",
        hotel: "N/A",
        transport: "Car to airport",
        weather: "Sunny, 34°C"
      }
    ]
  },
  kerala: {
    title: "Kerala 8-Day Itinerary",
    days: [
      {
        time: "Day 1",
        title: "Arrival in Kochi",
        desc: "Kickstart your Kerala journey in the historic town of Fort Kochi, blending colonial charm and rich local culture.",
        activity: "Watch a traditional Kathakali performance, take a heritage walk through Dutch and Portuguese-era buildings.",
        hotel: "Brunton Boatyard Hotel",
        transport: "Cab",
        weather: "Humid, 29°C"
      },
      {
        time: "Day 2",
        title: "Backwaters of Alleppey",
        desc: "Sail through serene palm-lined canals and witness rustic Kerala village life aboard a private houseboat.",
        activity: "Full-day houseboat cruise with authentic Kerala meals and fishing stops along the route.",
        hotel: "Spice Coast Cruises",
        transport: "Houseboat",
        weather: "Cloudy, 28°C"
      },
      {
        time: "Day 3",
        title: "Kumarakom",
        desc: "A nature lover's delight, explore tranquil backwaters and the exotic bird sanctuary of Kumarakom.",
        activity: "Visit Kumarakom Bird Sanctuary, enjoy canoe rides and experience a traditional Ayurvedic massage.",
        hotel: "Kumarakom Lake Resort",
        transport: "Cab",
        weather: "Rainy, 27°C"
      },
      {
        time: "Day 4",
        title: "Thekkady",
        desc: "Discover the wilderness of Periyar Wildlife Sanctuary and spice-scented plantations in Thekkady.",
        activity: "Go on a boat safari, join a guided spice garden tour, and witness martial arts (Kalaripayattu) show.",
        hotel: "Spice Village Resort",
        transport: "Cab",
        weather: "Cool, 24°C"
      },
      {
        time: "Day 5",
        title: "Munnar",
        desc: "Nestled in Western Ghats, Munnar offers lush green hills, misty valleys, and scenic tea plantations.",
        activity: "Visit the Tea Museum, hike to Echo Point, and relax at Mattupetty Dam with boating options.",
        hotel: "Parakkat Nature Resort",
        transport: "Cab",
        weather: "Foggy, 22°C"
      },
      {
        time: "Day 6",
        title: "Munnar Leisure",
        desc: "A free day to relax and breathe in the fresh mountain air amid scenic viewpoints and gardens.",
        activity: "Pamper yourself at a spa, visit Rose Garden, and enjoy sunset from Top Station viewpoint.",
        hotel: "Amber Dale Munnar",
        transport: "Local cab",
        weather: "Cloudy, 21°C"
      },
      {
        time: "Day 7",
        title: "Drive to Kochi",
        desc: "Return to Kochi for a cultural wrap-up and last-minute shopping in vibrant markets and malls.",
        activity: "Explore Lulu Mall, visit Jew Town in Mattancherry, and buy Kerala spices and handicrafts.",
        hotel: "Grand Hyatt Kochi",
        transport: "Cab",
        weather: "Warm, 28°C"
      },
      {
        time: "Day 8",
        title: "Departure",
        desc: "Say goodbye to Kerala’s lush beauty as you prepare for your return journey.",
        activity: "Hotel check-out, breakfast with a view, and airport drop-off.",
        hotel: "N/A",
        transport: "Cab to Kochi Airport",
        weather: "Hot, 30°C"
      }
    ]
  },

  japan: {
    title: "Japan 6-Day Itinerary",
    days: [
      {
        time: "Day 1",
        title: "Arrival in Tokyo",
        desc: "Land in Tokyo, a perfect fusion of ultra-modern living and ancient traditions.",
        activity: "Explore Shibuya Crossing, visit Meiji Shrine, dine in an izakaya, and try local ramen near your hotel.",
        hotel: "Park Hotel Tokyo",
        transport: "Narita Express + Metro",
        weather: "Cloudy, 23°C"
      },
      {
        time: "Day 2",
        title: "Tokyo Cultural Day",
        desc: "Dive into Tokyo’s cultural roots through its temples, art museums, and electronic meccas.",
        activity: "Visit Asakusa’s Senso-ji Temple, picnic in Ueno Park, shop anime gear in Akihabara.",
        hotel: "Shinjuku Granbell Hotel",
        transport: "Subway + walking",
        weather: "Sunny, 25°C"
      },
      {
        time: "Day 3",
        title: "Bullet Train to Kyoto",
        desc: "Experience the speed of the Shinkansen as you head to Japan's historic capital.",
        activity: "Tour Fushimi Inari Shrine with thousands of torii gates, stroll Gion’s lantern-lit lanes.",
        hotel: "Kyoto Granvia Hotel",
        transport: "Shinkansen (Bullet Train)",
        weather: "Mild, 24°C"
      },
      {
        time: "Day 4",
        title: "Kyoto Temple Tour",
        desc: "Explore UNESCO temples and Zen gardens set amidst rolling hills and bamboo forests.",
        activity: "Walk Arashiyama Bamboo Grove, visit Kinkaku-ji (Golden Pavilion), and Nijo Castle.",
        hotel: "Hotel Kanra Kyoto",
        transport: "Bus + train",
        weather: "Sunny, 27°C"
      },
      {
        time: "Day 5",
        title: "Day Trip to Nara",
        desc: "Experience the calm charm of Nara with sacred deer and iconic Buddha statues.",
        activity: "Feed friendly deer at Nara Park, explore Todai-ji Temple, and browse souvenir shops.",
        hotel: "Back to Kyoto hotel",
        transport: "Train to Nara",
        weather: "Warm, 26°C"
      },
      {
        time: "Day 6",
        title: "Return to Tokyo & Departure",
        desc: "Conclude your Japan adventure with some shopping and a final look at Tokyo’s skyline.",
        activity: "Travel back to Tokyo via Shinkansen, shop in Shinjuku, and enjoy sushi lunch before airport transfer.",
        hotel: "N/A",
        transport: "Shinkansen + airport train",
        weather: "Clear, 25°C"
      }
    ]
  },

  greece: {
    title: "Greece 7-Day Itinerary",
    days: [
      {
        time: "Day 1",
        title: "Arrival in Athens",
        desc: "Step back in time as you explore the ruins and monuments of ancient Athens.",
        activity: "Climb the Acropolis, visit the Parthenon, and have dinner in a traditional taverna in Plaka.",
        hotel: "Electra Palace Athens",
        transport: "Airport pickup + Athens Metro",
        weather: "Sunny, 28°C"
      },
      {
        time: "Day 2",
        title: "Athens City Exploration",
        desc: "Uncover more historic gems and enjoy the local café culture and bustling markets.",
        activity: "Tour the Temple of Olympian Zeus, visit Acropolis Museum, and shop at Monastiraki Flea Market.",
        hotel: "Coco-Mat Hotel Athens",
        transport: "Metro & walking",
        weather: "Clear skies, 27°C"
      },
      {
        time: "Day 3",
        title: "Ferry to Santorini",
        desc: "Sail across the Aegean to Santorini and be mesmerized by the white-washed buildings and blue domes.",
        activity: "Take the morning ferry, explore Fira and Oia, and enjoy sunset from a clifftop café.",
        hotel: "Canaves Oia Suites, Santorini",
        transport: "Ferry from Piraeus to Santorini",
        weather: "Sunny with breeze, 25°C"
      },
      {
        time: "Day 4",
        title: "Santorini Adventure",
        desc: "Explore volcanic beaches and taste the island’s unique wines and fresh seafood.",
        activity: "Join a catamaran cruise, bathe in hot springs, and enjoy wine tasting in Pyrgos Village.",
        hotel: "Katikies Hotel, Santorini",
        transport: "Shuttle transfers",
        weather: "Partly cloudy, 26°C"
      },
      {
        time: "Day 5",
        title: "Travel to Mykonos",
        desc: "Arrive at the glamorous island of Mykonos known for its lively vibe and stunning coast.",
        activity: "Sunbathe on Paradise Beach, walk through Mykonos Town, and capture photos with windmills.",
        hotel: "Cavo Tagoo Mykonos",
        transport: "Ferry from Santorini to Mykonos",
        weather: "Sunny, 29°C"
      },
      {
        time: "Day 6",
        title: "Leisure & Luxury in Mykonos",
        desc: "Enjoy a relaxing day filled with shopping, beach clubs, and Greek fine dining.",
        activity: "Relax at Psarou Beach, explore art galleries, and dine in Little Venice by the sea.",
        hotel: "Myconian Avaton Resort",
        transport: "Hotel shuttle",
        weather: "Clear, 30°C"
      },
      {
        time: "Day 7",
        title: "Return to Athens & Departure",
        desc: "Fly back to Athens and enjoy any remaining time shopping or sightseeing before leaving Greece.",
        activity: "Take a morning flight to Athens, shop at Ermou Street, and sip Greek coffee before departure.",
        hotel: "N/A",
        transport: "Flight from Mykonos to Athens",
        weather: "Mild, 26°C"
      }
    ]
  }
};





const Itinerary = () => {
  const { place } = useParams();
  const itinerary = itineraries[place?.toLowerCase()];

   useEffect(() => {
    window.scrollTo(0, 0); // ✅ scrolls to top when page opens
  }, []);

  if (!itinerary) {
    return (
      <div className="itinerary-container">
        <h2 className="itinerary-day-title">Itinerary Not Found</h2>
      </div>
    );
  }

  return (
    <>
      <video autoPlay muted loop className="background-video">
        <source src="/videos/ocean.mp4" type="video/mp4" />
      </video>

      <div className="itinerary-container">
        <h1 className="itinerary-day-title">{itinerary.title}</h1>
        <div className="itinerary-day-list">
       {itinerary.days.map((day, index) => (
  <div className="itinerary-card" key={index}>
    <div className="itinerary-time">{day.time}</div>
    <div className="itinerary-main-row">
      <div className="itinerary-icon">📍</div>
      <div>
        <div className="itinerary-title">{day.title}</div>
        <div className="itinerary-desc">{day.desc}</div>
        <div className="itinerary-extra"><strong>Activity:</strong> {day.activity}</div>
        <div className="itinerary-extra"><strong>Hotel:</strong> {day.hotel}</div>
        <div className="itinerary-extra"><strong>Transport:</strong> {day.transport}</div>
        <div className="itinerary-extra"><strong>Weather:</strong> {day.weather}</div>
      </div>
    </div>
  </div>
))}
        </div>
        <div style={{ height: "50px" }}></div>
      </div>
    </>
  );
};
<div style={{ height: "2000px", background: "rgba(255,0,0,0.1)" }}></div>

export default Itinerary;
