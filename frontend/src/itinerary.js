import React, { useEffect , useState} from "react";
import "./itinerary.css";
import { useParams, useNavigate } from "react-router-dom";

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
        activity: "Enjoy a guided street art tour, ride the iconic Ascensores, explore Pablo Neruda's house, and have fresh seafood at the harbor.",
        hotel: "Hotel Palacio Astoreca",
        transport: "Bus to Valparaíso",
        weather: "Mild, 19°C"
      },
      {
        time: "Day 3",
        title: "Atacama Desert",
        desc: "Fly north to the Atacama Desert, the driest place on Earth, and witness surreal landscapes including salt flats and geysers.",
        activity: "Visit Valle de la Luna, El Tatio Geysers, soak in natural hot springs, and enjoy a sunset over the desert's red-hued rocks.",
        hotel: "Hotel Cumbres San Pedro de Atacama",
        transport: "Flight + local tour bus",
        weather: "Dry and hot, 26°C"
      },
      {
        time: "Day 4",
        title: "Stargazing Night",
        desc: "Explore the vast night skies with some of the clearest views in the world, perfect for astronomy lovers and dreamers.",
        activity: "Tour the ALMA Observatory, attend a night photography session, and use telescopes to view planets and galaxies.",
        hotel: "Explora Atacama",
        transport: "Hotel transfer",
        weather: "Clear skies, 20°C"
      },
      {
        time: "Day 5",
        title: "Wine Route",
        desc: "Travel to Casablanca Valley, one of Chile’s premier wine-producing regions known for cool-climate white wines.",
        activity: "Wine tasting session at Matetic Vineyard, horseback ride through the vineyard, and farm-to-table dining experience.",
        hotel: "La Casona at Matetic Vineyards",
        transport: "Private driver",
        weather: "Sunny, 22°C"
      },
      {
        time: "Day 6",
        title: "Departure",
        desc: "Enjoy a relaxing morning before heading home, perhaps fitting in a spa session or final souvenir shopping.",
        activity: "Relax with a spa treatment, explore local artisan markets, and shop at Costanera Center, the largest mall in Latin America.",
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
        desc: "Begin in the capital with vibrant streets, rich history, and classic Polish cuisine in charming cafes.",
        activity: "Explore Old Town’s market square, visit Royal Castle, stroll through Łazienki Park, and dine on pierogi.",
        hotel: "Hotel Bristol, Warsaw",
        transport: "Taxi + Metro",
        weather: "Cloudy, 17°C"
      },
      {
        time: "Day 2",
        title: "Travel to Krakow",
        desc: "A scenic ride brings you to Poland’s cultural hub filled with architecture, stories, and hidden gems.",
        activity: "Walk through Wawel Castle, visit the Jewish quarter of Kazimierz, and enjoy a Polish dinner show.",
        hotel: "Hotel Copernicus",
        transport: "Train from Warsaw to Krakow",
        weather: "Sunny, 19°C"
      },
      {
        time: "Day 3",
        title: "Auschwitz Memorial",
        desc: "A moving experience exploring World War II history through preserved camps and emotional stories.",
        activity: "Join a full-day guided tour of Auschwitz-Birkenau, visit the museum, and reflect at the memorial garden.",
        hotel: "PURO Kraków Kazimierz",
        transport: "Tour bus",
        weather: "Mild, 18°C"
      },
      {
        time: "Day 4",
        title: "Zakopane Escape",
        desc: "Retreat to the mountains for fresh air, cultural insights, and cozy highland charm in Zakopane.",
        activity: "Visit Gubałówka funicular, shop in Krupówki Street, relax in hot springs, and enjoy local folk music.",
        hotel: "Aries Hotel & Spa",
        transport: "Bus to Zakopane",
        weather: "Cool, 14°C"
      },
      {
        time: "Day 5",
        title: "Back to Warsaw",
        desc: "Return to the capital for final sightseeing, leisure strolls, and memorable souvenir shopping.",
        activity: "Tour Wilanów Palace, explore modern museums, enjoy Polish desserts, and visit Złote Tarasy Mall.",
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
        desc: "Begin your trip with vibrant beaches, iconic Art Deco vibes, and warm ocean breezes.",
        activity: "Relax at South Beach, explore Ocean Drive, dine on rooftop lounges, and sip cocktails at sunset.",
        hotel: "Loews Miami Beach Hotel",
        transport: "Airport shuttle",
        weather: "Sunny, 31°C"
      },
      {
        time: "Day 2",
        title: "Art & Culture",
        desc: "Miami’s artistic flair comes alive with world-class murals, museums, and Latin vibes.",
        activity: "Tour Wynwood Walls, visit Pérez Art Museum, stroll through the Design District, and enjoy Cuban music in Little Havana.",
        hotel: "The Betsy Hotel, South Beach",
        transport: "Uber and walking",
        weather: "Partly cloudy, 30°C"
      },
      {
        time: "Day 3",
        title: "Nature Day",
        desc: "Explore the untamed beauty of Florida’s natural gems and enjoy local wildlife close-up.",
        activity: "Ride an Everglades airboat, spot alligators, have Cuban lunch, and walk mangrove trails in Biscayne National Park.",
        hotel: "Kimpton EPIC Hotel",
        transport: "Tour bus",
        weather: "Humid, 32°C"
      },
      {
        time: "Day 4",
        title: "Shopping & Departure",
        desc: "Wrap up with local finds, great brunch spots, and beachside views before departure.",
        activity: "Brunch near the beach, shop at Lincoln Road Mall and Bayside Marketplace, and take final beach photos.",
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
      desc: `Experience the charm of the Himalayas with serene valleys, snow-capped peaks, and vibrant local traditions.`,
      activity: `Start your morning with hot chai overlooking the mountains, then explore nearby waterfalls, temples, and cafes. End your day around a bonfire with folk music.`,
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
        activity: "Explore City Palace, Hawa Mahal, shop in Bapu Bazaar, and enjoy a sunset rooftop dinner with folk dance.",
        hotel: "Samode Haveli",
        transport: "Cab from airport",
        weather: "Hot, 36°C"
      },
      {
        time: "Day 2",
        title: "Amer Fort & More",
        desc: "Discover Jaipur’s history through hilltop forts, artistic heritage, and cultural shows.",
        activity: "Tour Amer Fort, attend light & sound show, shop for handicrafts, and dine on Rajasthani thali.",
        hotel: "Rambagh Palace",
        transport: "Cab",
        weather: "Sunny, 38°C"
      },
      {
        time: "Day 3",
        title: "Jodhpur",
        desc: "Head to the Blue City, where vibrant alleys and magnificent forts capture the spirit of Rajasthan.",
        activity: "Explore Mehrangarh Fort, Jaswant Thada, taste spicy street food, and visit local textile shops.",
        hotel: "RAAS Jodhpur",
        transport: "Train from Jaipur",
        weather: "Dry, 35°C"
      },
      {
        time: "Day 4",
        title: "Udaipur",
        desc: "Embrace the romance of lakeside palaces, scenic boat rides, and heritage dining in Udaipur.",
        activity: "Boat ride on Lake Pichola, visit Jag Mandir, relax in lakeside cafes, and shop for handmade jewelry.",
        hotel: "Taj Lake Palace",
        transport: "Car transfer",
        weather: "Pleasant, 32°C"
      },
      {
        time: "Day 5",
        title: "Return",
        desc: "Wrap up with local markets, arts, and one last taste of regal Rajasthan before heading home.",
        activity: "Visit Albert Hall Museum, shop at local bazaars, capture views of Hawa Mahal, and enjoy heritage brunch.",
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
        desc: "Begin in Fort Kochi with coastal charm, colonial buildings, and local art and spice markets.",
        activity: "Watch a Kathakali performance, walk along Chinese fishing nets, and sip coffee by the harbor.",
        hotel: "Brunton Boatyard Hotel",
        transport: "Cab",
        weather: "Humid, 29°C"
      },
      {
        time: "Day 2",
        title: "Backwaters of Alleppey",
        desc: "Sail through scenic canals on a private houseboat and enjoy traditional Kerala life on water.",
        activity: "Cruise through villages, enjoy onboard meals, fish with locals, and stargaze from the deck.",
        hotel: "Spice Coast Cruises",
        transport: "Houseboat",
        weather: "Cloudy, 28°C"
      },
      {
        time: "Day 3",
        title: "Kumarakom",
        desc: "Embrace nature and wellness through tranquil backwaters, birds, and healing traditions.",
        activity: "Visit bird sanctuary, go canoeing, try Ayurvedic massage, and watch the sunset by Vembanad Lake.",
        hotel: "Kumarakom Lake Resort",
        transport: "Cab",
        weather: "Rainy, 27°C"
      },
      {
        time: "Day 4",
        title: "Thekkady",
        desc: "Head into Kerala’s forested hills, wildlife reserves, and fragrant spice plantations.",
        activity: "Boat ride in Periyar Lake, tour spice farms, watch martial arts show, and enjoy Kerala meals.",
        hotel: "Spice Village Resort",
        transport: "Cab",
        weather: "Cool, 24°C"
      },
      {
        time: "Day 5",
        title: "Munnar",
        desc: "Journey into the green heart of tea country and enjoy mountain views and peaceful vibes.",
        activity: "Tour tea museum, walk in Echo Point, shop at tea outlets, and enjoy lakeside boat rides.",
        hotel: "Parakkat Nature Resort",
        transport: "Cab",
        weather: "Foggy, 22°C"
      },
      {
        time: "Day 6",
        title: "Munnar Leisure",
        desc: "Unwind with a free day surrounded by blooming gardens, misty hills, and fresh air.",
        activity: "Visit Rose Garden, enjoy spa therapy, and watch sunset from Top Station viewpoint.",
        hotel: "Amber Dale Munnar",
        transport: "Local cab",
        weather: "Cloudy, 21°C"
      },
      {
        time: "Day 7",
        title: "Drive to Kochi",
        desc: "Return to Kochi for final explorations, shopping, and relaxed coastal evening walks.",
        activity: "Explore Lulu Mall, shop in Jew Town, visit spice markets, and enjoy seafood by the bay.",
        hotel: "Grand Hyatt Kochi",
        transport: "Cab",
        weather: "Warm, 28°C"
      },
      {
        time: "Day 8",
        title: "Departure",
        desc: "Enjoy your last morning in Kerala with scenic breakfast views and a warm sendoff.",
        activity: "Take a waterfront stroll, savor a final Kerala breakfast, and check out before airport drop.",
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
        desc: "Begin your Japanese journey in Tokyo a fusion of modern skyscrapers,pop culture,and quiet temples.",
        activity: "Explore Shibuya Crossing, visit Meiji Shrine, enjoy ramen at a local izakaya, and shop in Harajuku.",
        hotel: "Park Hotel Tokyo",
        transport: "Narita Express + Metro",
        weather: "Cloudy, 23°C"
      },
      {
        time: "Day 2",
        title: "Tokyo Cultural Day",
        desc: "Uncover Tokyo’s cultural treasures through historical temples, gardens, and traditional cuisine.",
        activity: "Visit Senso-ji Temple, wander Ueno Park, try sushi at Tsukiji Market, and explore teamLabs Borderless.",
        hotel: "Shinjuku Granbell Hotel",
        transport: "Subway + walking",
        weather: "Sunny, 25°C"
      },
      {
        time: "Day 3",
        title: "Bullet Train to Kyoto",
        desc: "Take a scenic ride on the — Shinkansen and step into Kyoto’s peaceful world of shrines and  samurai history.",
        activity: "Tour Fushimi Inari Shrine, stroll Gion’s lantern-lit lanes, and enjoy a tea ceremony experience.",
        hotel: "Kyoto Granvia Hotel",
        transport: "Shinkansen (Bullet Train)",
        weather: "Mild, 24°C"
      },
      {
        time: "Day 4",
        title: "Kyoto Temple Tour",
desc: "Explore Kyoto’s majestic — Zen gardens, wooden temples, and UNESCO world heritage sites nestled among serene hills and forests.",
        activity: "Walk through Arashiyama Bamboo Grove, visit Kinkaku-ji, and unwind by Philosopher's Path.",
        hotel: "Hotel Kanra Kyoto",
        transport: "Bus + train",
        weather: "Sunny, 27°C"
      },
      {
        time: "Day 5",
        title: "Day Trip to Nara",
desc: "Enjoy a peaceful escape to Nara — home to sacred deer and iconic temples steeped in history, quiet gardens, and local culture.",
        activity: "Feed deer at Nara Park, explore Todai-ji Temple, and try mochi on Higashimuki Street.",
        hotel: "Return to Kyoto hotel",
        transport: "Train to Nara",
        weather: "Warm, 26°C"
      },
      {
        time: "Day 6",
        title: "Return to Tokyo & Departure",
        desc: "Wrap up your trip with some last-minute shopping and panoramic city views before flying home.",
        activity: "Take Shinkansen to Tokyo, shop at Shinjuku and Ginza, and enjoy sushi lunch before airport transfer.",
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
        desc: "Begin in the historic capital of Athens, where ancient landmarks meet vibrant street life.",
        activity: "Climb the Acropolis, explore the Parthenon, stroll through Plaka, and enjoy a rooftop taverna dinner.",
        hotel: "Electra Palace Athens",
        transport: "Airport pickup + Metro",
        weather: "Sunny, 28°C"
      },
      {
        time: "Day 2",
        title: "Athens Exploration",
        desc: "Dive deeper into Greek culture with museums, markets, and hidden gems throughout the city.",
        activity: "Tour the Temple of Olympian Zeus, visit Acropolis Museum, and browse Monastiraki Flea Market.",
        hotel: "Coco-Mat Hotel Athens",
        transport: "Metro & walking",
        weather: "Clear skies, 27°C"
      },
      {
        time: "Day 3",
        title: "Ferry to Santorini",
        desc: "Head to the iconic island of Santorini, known for sunsets, caldera views, and whitewashed villages.",
        activity: "Ferry to Santorini, relax at Fira, dine in Oia, and take photos from clifftop viewpoints.",
        hotel: "Canaves Oia Suites",
        transport: "Ferry from Piraeus",
        weather: "Breezy, 25°C"
      },
      {
        time: "Day 4",
        title: "Santorini Adventure",
        desc: "Explore the volcanic beauty of the island and taste local wines and cuisine.",
        activity: "Catamaran cruise to hot springs, visit Red Beach, and attend a wine tasting in Pyrgos Village.",
        hotel: "Katikies Hotel",
        transport: "Shuttle transfers",
        weather: "Partly cloudy, 26°C"
      },
      {
        time: "Day 5",
        title: "Travel to Mykonos",
        desc: "Continue your Aegean adventure with a trip to stylish and sunny Mykonos.",
        activity: "Relax at Paradise Beach, explore Mykonos Town, and enjoy nightlife in Little Venice.",
        hotel: "Cavo Tagoo Mykonos",
        transport: "Ferry from Santorini",
        weather: "Sunny, 29°C"
      },
      {
        time: "Day 6",
        title: "Mykonos Leisure",
        desc: "Unwind with luxury experiences and seaside relaxation on your final island day.",
        activity: "Visit Psarou Beach, explore boutiques, dine at a cliffside restaurant, and swim in crystal waters.",
        hotel: "Myconian Avaton Resort",
        transport: "Hotel shuttle",
        weather: "Clear, 30°C"
      },
      {
        time: "Day 7",
        title: "Return to Athens & Departure",
        desc: "Fly back to Athens for a brief farewell to Greece before heading home.",
        activity: "Morning flight to Athens, shop at Ermou Street, sip Greek coffee, and transfer to airport.",
        hotel: "N/A",
        transport: "Flight + Airport Metro",
        weather: "Mild, 26°C"
      }
    ]
  }

};

const Itinerary = () => {
  const { place } = useParams();
  const navigate = useNavigate();
  const itinerary = itineraries[place?.toLowerCase()];

const [loaded, setLoaded] = useState(false);

useEffect(() => {
  setTimeout(() => {
    window.scrollTo(0, 0);
    setLoaded(true);
  }, 50);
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
        <div className="back-button" onClick={() => navigate("/home")}>
          ←
        </div>

        <h1 className="itinerary-day-title">{itinerary.title}</h1>

        <div className="itinerary-day-list">
  {itinerary.days.map((day, index) => (
    <section className="itinerary-day-section" key={index}>
      <div className="itinerary-time">{day.time}</div>
      <div className="itinerary-title">{day.title}</div>
      <div className="itinerary-desc">{day.desc}</div>
      <div className="itinerary-extra"><strong>Activity:</strong> {day.activity}</div>
      <div className="itinerary-extra"><strong>Hotel:</strong> {day.hotel}</div>
      <div className="itinerary-extra"><strong>Transport:</strong> {day.transport}</div>
      <div className="itinerary-extra"><strong>Weather:</strong> {day.weather}</div>
    </section>
  ))}


        </div>

        <div style={{ height: "50px" }}></div>
      </div>
    </>
  );
};

export default Itinerary;
