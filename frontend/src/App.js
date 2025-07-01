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
import Result from './Result.js';
import Chatbot from './chatbot.js';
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

      <video
        className="background-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/video/video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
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
            <Route path="/Result" element={<Result />} />
            <Route path="/chatbot" element={<Chatbot />} />

            {/* ✅ Scroll fix: Only wrap itinerary route */}
            <Route
              path="/itinerary/:place"
              element={
                <div style={{ minHeight: "100vh", overflowY: "auto" }}>
                  <Itinerary />
                </div>
              }
            />
          </Route>

          {/* 404 */}
          <Route path="*" element={<Notfound />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
