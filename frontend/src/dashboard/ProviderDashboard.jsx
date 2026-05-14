import { useEffect, useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";
import {
  FaSpinner,
  FaTools,
  FaCalendarCheck,
  FaCheck,
  FaTimes,
  FaPlus,
  FaUser,
  FaRupeeSign,
  FaClipboardList,
  FaInfoCircle,
} from "react-icons/fa";
import { MdPendingActions, MdDone, MdCancel } from "react-icons/md";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function ProviderDashboard() {
  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("bookings");

  // Load provider's services
  const loadServices = async () => {
    try {
      const res = await API.get("/services/my");
      setServices(res.data);
    } catch {
      toast.error("Failed to load services");
    }
  };

  // Delete service (Provider)
  const deleteService = async (serviceId) => {
    try {
      await API.delete(`/services/${serviceId}`);

      // Remove deleted service from UI
      setServices((prev) => prev.filter((s) => s._id !== serviceId));

      toast.success("Service deleted successfully");
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Service cannot be deleted because it is already booked",
      );
    }
  };

  // Load provider's bookings
  const loadBookings = async () => {
    try {
      const res = await API.get("/bookings/provider");
      setBookings(res.data);
    } catch {
      toast.error("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  // Accept booking (Provider)
  const acceptBooking = async (id) => {
    try {
      await API.put(`/bookings/provider/accept/${id}`);
      toast.success("Booking accepted successfully!");
      loadBookings();
    } catch {
      toast.error("Failed to accept booking");
    }
  };

  // Cancel booking (Provider)
  const cancelBooking = async (id) => {
    try {
      await API.put(`/bookings/provider/cancel/${id}`);
      toast.success("Booking cancelled successfully!");
      loadBookings();
    } catch {
      toast.error("Failed to cancel booking");
    }
  };

  useEffect(() => {
    loadServices();
    loadBookings();
  }, []);

  const pendingBookings = bookings.filter((b) => b.status === "pending");
  const acceptedBookings = bookings.filter((b) => b.status === "accepted");
  const cancelledBookings = bookings.filter((b) => b.status === "cancelled");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <FaSpinner className="animate-spin text-4xl text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8 flex justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center gap-2">
              <FaClipboardList className="text-blue-600" />
              Provider Dashboard
            </h1>
            <p className="text-gray-600 mt-2 ml-10 text-[18px]">
              Manage your services and bookings
            </p>
          </div>
          <Link
            to="/add-service"
            className="flex items-center space-x-2 bg-[#2563EB] h-10 p-4 text-xl text-white rounded-lg"
          >
            <FaPlus className="w-4 h-4" />
            <span className="font-medium">Add Service</span>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Services</p>
                <p className="text-2xl font-bold text-gray-800">
                  {services.length}
                </p>
              </div>
              <FaTools className="text-3xl text-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Pending Bookings</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {pendingBookings.length}
                </p>
              </div>
              <MdPendingActions className="text-3xl text-yellow-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Accepted</p>
                <p className="text-2xl font-bold text-green-600">
                  {acceptedBookings.length}
                </p>
              </div>
              <MdDone className="text-3xl text-green-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Cancelled</p>
                <p className="text-2xl font-bold text-red-600">
                  {cancelledBookings.length}
                </p>
              </div>
              <MdCancel className="text-3xl text-red-500" />
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab("bookings")}
              className={`flex items-center gap-2 px-4 py-3 font-medium text-sm md:text-base transition-colors ${
                activeTab === "bookings"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <FaCalendarCheck />
              Bookings ({bookings.length})
            </button>
            <button
              onClick={() => setActiveTab("services")}
              className={`flex items-center gap-2 px-4 py-3 font-medium text-sm md:text-base transition-colors ${
                activeTab === "services"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <FaTools />
              Services ({services.length})
            </button>
          </div>
        </div>

        {/* Bookings Tab */}
        {activeTab === "bookings" && (
          <div className="bg-white rounded-xl shadow overflow-hidden">
            <div className="p-4 md:p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                <FaCalendarCheck className="text-blue-600" />
                Booking Requests
              </h2>
            </div>

            {bookings.length === 0 ? (
              <div className="p-8 text-center">
                <FaCalendarCheck className="text-4xl text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No booking requests yet</p>
                <p className="text-gray-400 text-sm mt-1">
                  Your bookings will appear here
                </p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {bookings.map((b) => (
                  <div
                    key={b._id}
                    className="p-4 md:p-6 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      {/* Booking Info */}
                      <div className="flex-1">
                        <div className="flex items-start gap-3">
                          <div className="bg-blue-50 p-3 rounded-lg">
                            <FaTools className="text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-800">
                              {b.service?.title}
                            </h3>
                            <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-gray-600">
                              <span className="flex items-center gap-1">
                                <FaUser className="text-gray-400" />
                                {b.user?.name || "Anonymous User"}
                              </span>
                              <span className="flex items-center gap-1">
                                <FaRupeeSign className="text-gray-400" />
                                {b.service?.price || "N/A"}
                              </span>
                              <span
                                className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  b.status === "accepted"
                                    ? "bg-green-100 text-green-800"
                                    : b.status === "cancelled"
                                      ? "bg-red-100 text-red-800"
                                      : "bg-yellow-100 text-yellow-800"
                                }`}
                              >
                                {b.status.charAt(0).toUpperCase() +
                                  b.status.slice(1)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col sm:flex-row gap-2">
                        {b.status === "pending" ? (
                          <>
                            <button
                              onClick={() => acceptBooking(b._id)}
                              className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium "
                            >
                              <FaCheck />
                              Accept
                            </button>
                            <button
                              onClick={() => cancelBooking(b._id)}
                              className="flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium "
                            >
                              <FaTimes />
                              Cancel
                            </button>
                          </>
                        ) : (
                          <span className="px-4 py-2 text-gray-500 text-sm flex items-center gap-2">
                            <FaInfoCircle />
                            Action completed
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Services Tab */}
        {activeTab === "services" && (
          <div className="bg-white rounded-xl shadow overflow-hidden">
            <div className="p-4 md:p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                <FaTools className="text-blue-600" />
                My Services
              </h2>
            </div>

            {services.length === 0 ? (
              <div className="p-8 text-center">
                <FaTools className="text-4xl text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No services added yet</p>
                <p className="text-gray-400 text-sm mt-1">
                  Start by adding your first service
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 md:p-6">
                {services.map((s) => (
                  <div
                    key={s._id}
                    className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow bg-white"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="bg-blue-50 p-3 rounded-lg">
                        <FaTools className="text-blue-600" />
                      </div>
                      <span className="flex items-center gap-1 font-bold text-green-600 text-lg">
                        <FaRupeeSign />
                        {s.price}
                      </span>
                    </div>

                    <h3 className="font-bold text-gray-800 text-lg mb-2 line-clamp-1">
                      {s.title}
                    </h3>

                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {s.description || "No description provided"}
                    </p>

                    <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                      <span className="text-xs text-gray-500">
                        {s.category || "Uncategorized"}
                      </span>

                      <button
                        onClick={() => deleteService(s._id)}
                        className="text-sm px-3 py-1 rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Mobile Tab Indicator */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 flex justify-between md:hidden">
          <button
            onClick={() => setActiveTab("bookings")}
            className={`flex flex-col items-center gap-1 p-2 ${
              activeTab === "bookings" ? "text-blue-600" : "text-gray-500"
            }`}
          >
            <FaCalendarCheck size={20} />
            <span className="text-xs">Bookings</span>
          </button>
          <button
            onClick={() => setActiveTab("services")}
            className={`flex flex-col items-center gap-1 p-2 ${
              activeTab === "services" ? "text-blue-600" : "text-gray-500"
            }`}
          >
            <FaTools size={20} />
            <span className="text-xs">Services</span>
          </button>
        </div>
      </div>
    </>
  );
}
