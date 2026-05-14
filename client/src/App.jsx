import { Routes, Route, Navigate } from "react-router-dom";

// Auth pages
import Login from "./components/Login";
import Register from "./components/Register";

// Booking pages
import UserBookings from "./pages/UserBookings";
import ProviderBookings from "./pages/ProviderBookings";

// Dashboards
import ProviderDashboard from "./dashboard/ProviderDashboard";
import UserDashboard from "./dashboard/UserDashboard";

// Other pages and components
import AddService from "./pages/Addservice";
import Home from "./components/Home";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      {/* Application routes */}
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User routes */}
        <Route path="/user/bookings" element={<UserBookings />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />

        {/* Provider routes */}
        <Route path="/provider/bookings" element={<ProviderBookings />} />
        <Route path="/provider-dashboard" element={<ProviderDashboard />} />
        <Route path="/add-service" element={<AddService />} />

        {/* Redirect unknown routes to home */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      {/* Common footer shown on all pages */}
      <Footer />
    </>
  );
}
