import { Routes, Route, useLocation } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Landing from "./pages/Landing";
import Events from "./pages/Events";
import EventDetail from "./pages/EventDetail";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";
import Booking from "./pages/Booking";

import Navbar from "./components/Navbar";

function App() {
  const location = useLocation();

  const hideNavbarRoutes = ["/", "/login", "/signup"];

  const showNavbar = !hideNavbarRoutes.includes(location.pathname);

  return (
    <div className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white min-h-screen transition-colors duration-300">

      {/* ✅ CONDITIONAL NAVBAR */}
      {showNavbar && <Navbar />}

      <Routes>
        
        <Route path="/" element={<Landing />} />

        
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/events" element={<Events />} />
        <Route path="/event/:id" element={<EventDetail />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/booking/:id" element={<Booking />} />
      </Routes>

    </div>
  );
}

export default App;