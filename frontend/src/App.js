import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './login.js';
import Register from './register.js';
import Dashboard from './dashboard.js';
import Notfound from './404.js';
import Home from './Home.js';
import DashboardLayout from './DashboardLayout.js';
import About from './About.js';
import Services from './Services.js';
import Destinations from './destination.js';

function App() {
  return (
    <div className="App">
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
             <Route path="/About" element={<About/>} />
            <Route path="/Services" element={<Services/>} />
            <Route path="/destination" element={<Destinations/>} />

            {/* aur bhi dashboard related routes yahin add karo */}
          </Route>

          {/* 404 */}
          <Route path="*" element={<Notfound />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;