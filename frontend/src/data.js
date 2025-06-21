import hotel1 from './hotel1.jpg';
import hotel2 from './hotel2.jpg';
import hotel3 from './hotel3.jpg';
import hotel4 from './hotel4.jpg';
import graphImg from './graph.png';
import avatar from './avatar.jpg';

export const user = {
  name: "Watson",
  role: "Traveller",
  avatar: avatar
};

export const menuItems = [
  { label: "Home", icon: "🏠" },
  { label: "Explore", icon: "🧭" },
  { label: "Bookings", icon: "📅" },
  { label: "Favorites", icon: "❤️" },
  { label: "Settings", icon: "⚙️" }
];

export const hotelCards = [
  {
    title: "Sunset Paradise",
    subtitle: "Bali, Indonesia",
    image: hotel1
  },
  {
    title: "Mountain Retreat",
    subtitle: "Aspen, Colorado",
    image: hotel2
  },
  {
    title: "Urban Escape",
    subtitle: "Tokyo, Japan",
    image: hotel3
  },
  {
    title: "Ocean Breeze",
    subtitle: "Maldives",
    image: hotel4
  }
];

export const selectedHotel = {
  title: "Sunset Paradise",
  location: "Bali, Indonesia",
  description: "Relax in the heart of nature at this luxurious oceanfront resort.",
  image: hotel1,
  thumbnails: [hotel2, hotel3, hotel4],
  graph: graphImg
};

export const calendar = {
  month: "June",
  year: 2025,
  selectedDates: [3, 8, 15, 22]
};