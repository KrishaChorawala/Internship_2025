import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Login from './login.js';
import Register from './register.js';
import Dashboard from './dashboard.js';
import Notfound from './404.js';
import Home from './Home.js';
import DashboardLayout from './DashboardLayout.js';
import About from './About.js';
import Services from './Services.js';
import Destinations from './destination.js';
import Flight from './flight.js';
import Feedback from './feedback.js';
import Itinerary from './itinerary.js';
import Result1 from './result1.js';
import Chatbot from './chatbot.js';
import Contact from './contact.js';
import Blog from './Blog.js';
import PrivacyPolicy from './PrivacyPolicy.js';
import CookiePolicy from './CookiePolicy.js';
import Terms from './terms.js';
import Faq from './faq.js';
import Home1 from './home1.js'
import Wishlist from './wishlist.js'
import ItineraryPage from './itinerarypage.js'
import LocalTips from './localtips.js';


function App() {
  return (
    <div className="App">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />

     <div
  className="background-image"
  style={{ backgroundImage: "url('/images/bg.jpg')" }}
></div>



      <BrowserRouter>
   
        <Routes>

          <Route path="/" element={<Home1 />} />
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected routes under dashboard layout */}
          <Route element={<DashboardLayout />}>
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/About" element={<About />} />
  <Route path="/Services" element={<Services />} />
  <Route path="/destination" element={<Destinations />} />
  <Route path="/flight" element={<Flight />} />
  <Route path="/feedback" element={<Feedback />} />
  <Route path="/result" element={<Result1 />} />
  <Route path="/chatbot" element={<Chatbot />} />
   <Route path="/contact" element={<Contact />} />
    <Route path="/Blog" element={<Blog />} />
    <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />
    <Route path="/CookiePolicy" element={<CookiePolicy />} />
    <Route path="/terms" element={<Terms />} />
    <Route path="/faq" element={<Faq />} />
    <Route path="/wishlist" element={<Wishlist />} />
    <Route path="/localtips" element={<LocalTips />} />

    
    
<Route path="/itinerary/:place" element={<ItineraryPage />} />


          </Route>

          <Route path="*" element={<Notfound />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
