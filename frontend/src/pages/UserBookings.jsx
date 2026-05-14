// React hooks for state and lifecycle
import { useEffect, useState } from "react";

// API instance for backend requests
import API from "../services/api";

// Toast notifications for success and error messages
import toast from "react-hot-toast";

// Icons used in the UI
import {
  FaCalendarAlt,
  FaTimes,
  FaCheckCircle,
  FaClock,
  FaCalendarCheck,
  FaClipboard,
} from "react-icons/fa";

// Top navigation bar
import Navbar from "../components/Navbar.jsx";

// Router link for navigation
import { Link } from "react-router-dom";

// UserBookings component
export default function UserBookings() {
  // Stores all user bookings
  const [bookings, setBookings] = useState([]);

  // Loading state for initial data fetch
  const [loading, setLoading] = useState(true);

  // Fetch user bookings from backend
  const loadBookings = async () => {
    try {
      const res = await API.get("/bookings/user");
      setBookings(res.data);
    } catch {
      toast.error("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  // Load bookings when component mounts
  useEffect(() => {
    loadBookings();
  }, []);

  // Cancel a booking
  const cancelBooking = async (id) => {
    try {
      await API.put(`/bookings/cancel/${id}`);
      toast.success("Booking cancelled successfully");

      // Update booking status locally
      setBookings((prev) =>
        prev.map((b) =>
          b._id === id ? { ...b, status: "cancelled" } : b
        )
      );
    } catch {
      toast.error("Failed to cancel booking");
    }
  };

  // Return icon based on booking status
  const getStatusIcon = (status) => {
    switch (status) {
      case "accepted":
        return <FaCheckCircle className="text-green-600" />;
      case "cancelled":
        return <FaTimes className="text-red-600" />;
      default:
        return <FaClock className="text-yellow-600" />;
    }
  };

  // Return color classes based on booking status
  const getStatusColor = (status) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-600";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-yellow-100 text-yellow-600";
    }
  };

  // Loader while data is being fetched
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-50 p-4 md:p-8">
        <div className="max-w-4xl mx-auto">

          {/* Page header */}
          <div className="mb-8 flex justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <FaCalendarAlt className="text-3xl text-blue-600" />
                <h1 className="text-3xl font-bold text-gray-900">
                  My Bookings
                </h1>
              </div>
              <p className="text-gray-600">
                Track and manage all your service appointments
              </p>
            </div>

            {/* Redirect to dashboard */}
            <Link
              to="/user-dashboard"
              className="flex items-center text-md gap-2 h-4 py-6 px-4 rounded-md
              text-white bg-[#2563EB]
              shadow-md hover:bg-[#1D4ED8]
              hover:shadow-lg transition-all duration-300"
            >
              <FaClipboard />
              Book Services
            </Link>
          </div>

          {/* Statistics cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">

            {/* Total bookings */}
            <div className="bg-white rounded-xl shadow p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Bookings</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {bookings.length}
                  </p>
                </div>
                <FaCalendarAlt className="text-blue-500 text-2xl" />
              </div>
            </div>

            {/* Confirmed bookings */}
            <div className="bg-white rounded-xl shadow p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Confirmed</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {bookings.filter((b) => b.status === "accepted").length}
                  </p>
                </div>
                <FaCheckCircle className="text-green-500 text-2xl" />
              </div>
            </div>

            {/* Pending bookings */}
            <div className="bg-white rounded-xl shadow p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Pending</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {bookings.filter((b) => b.status === "pending").length}
                  </p>
                </div>
                <FaClock className="text-yellow-500 text-2xl" />
              </div>
            </div>

            {/* Cancelled bookings */}
            <div className="bg-white rounded-xl shadow p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Cancelled</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {bookings.filter((b) => b.status === "cancelled").length}
                  </p>
                </div>
                <FaTimes className="text-red-500 text-2xl" />
              </div>
            </div>
          </div>

          {/* Booking list */}
          <div className="bg-white rounded-2xl shadow overflow-hidden">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold text-gray-900">
                Booking History
              </h2>
            </div>

            {/* Empty state */}
            {bookings.length === 0 ? (
              <div className="text-center py-16">
                <FaCalendarCheck className="text-6xl text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  No Bookings Yet
                </h3>
                <p className="text-gray-500 max-w-sm mx-auto">
                  You haven't booked any services yet.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">

                {/* Individual booking card */}
                {bookings.map((b) => (
                  <div
                    key={b._id}
                    className="p-6 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

                      {/* Booking details */}
                      <div className="flex-1">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                            {getStatusIcon(b.status)}
                          </div>

                          <div>
                            <h3 className="font-bold text-gray-900 text-lg mb-1">
                              {b.service?.title}
                            </h3>
                            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                              {b.service?.description}
                            </p>

                            <div className="flex flex-wrap gap-3">
                              <span
                                className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                                  b.status
                                )}`}
                              >
                                {b.status.charAt(0).toUpperCase() +
                                  b.status.slice(1)}
                              </span>

                              <span className="text-gray-500 text-sm">
                                {new Date(b.createdAt).toLocaleDateString(
                                  "en-IN",
                                  {
                                    weekday: "short",
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                  }
                                )}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Actions and price */}
                      <div className="flex items-center gap-3">
                        {b.status === "pending" && (
                          <button
                            onClick={() => cancelBooking(b._id)}
                            className="px-4 py-2 border border-red-600 text-red-600 rounded-lg font-medium hover:bg-red-50 transition-colors flex items-center gap-2"
                          >
                            <FaTimes />
                            Cancel Booking
                          </button>
                        )}

                        <div className="text-right">
                          <p className="text-2xl font-bold text-gray-900">
                            ₹{b.service?.price}
                          </p>
                          <p className="text-gray-500 text-sm">
                            Service fee
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
