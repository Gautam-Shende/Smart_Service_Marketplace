// React hooks for state management and side effects
import { useEffect, useState } from "react";

// API service to handle backend requests
import API from "../services/api";

// Toast notifications for success and error messages
import toast from "react-hot-toast";

// Navbar component
import Navbar from "../components/Navbar.jsx";

// Link component for navigation
import { Link } from "react-router-dom";

// Services component to display available services
import Services from "../pages/Services.jsx";

// Icon for bookings button
import { FaClipboardList } from "react-icons/fa";

export default function UserDashboard() {
  // State to store all available services
  const [services, setServices] = useState([]);

  // State to store user's bookings
  const [bookings, setBookings] = useState([]);

  // Fetch all services from backend
  const loadServices = async () => {
    const res = await API.get("/services");
    setServices(res.data);
  };

  // Fetch logged-in user's bookings
  const loadBookings = async () => {
    const res = await API.get("/bookings/my");
    setBookings(res.data);
  };

  // Book a service using service ID
  const bookService = async (serviceId) => {
    try {
      await API.post("/bookings", { serviceId });
      toast.success("Service booked successfully!");
      loadBookings(); // Refresh bookings after success
    } catch {
      toast.error("Booking failed");
    }
  };

  // Cancel an existing booking
  const cancelBooking = async (id) => {
    await API.delete(`/bookings/${id}`);
    toast.success("Booking cancelled");
    loadBookings(); // Refresh bookings after cancellation
  };

  // Load services and bookings when page loads
  useEffect(() => {
    loadServices();
    loadBookings();
  }, []);

  return (
    <>
      {/* Top navigation bar */}
      <Navbar />

      {/* Page container */}
      <div className="min-h-screen bg-gray-50 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">

          {/* Dashboard header */}
          <div className="mb-8 flex justify-between">
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome to Your{" "}
              <span className="text-[#2563eB]">Dashboard</span>
              <p className="text-gray-600 text-[18px] mt-2">
                Book services and manage your appointments
              </p>
            </h1>

            {/* My Bookings button */}
            <Link
              to="/user/bookings"
              className="flex items-center gap-3 h-4 py-5 px-3 rounded-md
              text-white bg-[#2563EB]
              shadow-md hover:bg-[#1D4ED8]
              hover:shadow-lg transition-all duration-300"
            >
              <FaClipboardList className="text-xl" />
              <span className="font-medium">My Bookings</span>
            </Link>
          </div>

          {/* Main content grid */}
          <div className="grid lg:grid-cols-3 gap-8">

            {/* Services section (takes 2 columns on large screens) */}
            <div className="lg:col-span-2">
              <Services
                services={services}
                bookService={bookService}
              />
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
