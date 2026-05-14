// React hooks for state and lifecycle handling
import { useEffect, useState } from "react";

// API service for backend requests
import API from "../services/api";

// Toast notifications for success messages
import toast from "react-hot-toast";

export default function ProviderBookings() {
  // State to store provider bookings
  const [bookings, setBookings] = useState([]);

  // Load provider bookings when component mounts
  useEffect(() => {
    API.get("/bookings/provider").then((res) =>
      setBookings(res.data)
    );
  }, []);

  // Update booking status (accept / other status)
  const update = async (id, status) => {
    // Send status update to backend
    await API.put(`/bookings/${id}`, { status });

    // Show success message
    toast.success(`Booking ${status}`);

    // Update booking status locally without refetching
    setBookings(
      bookings.map((b) =>
        b._id === id ? { ...b, status } : b
      )
    );
  };

  return (
    <div className="p-6">
      {/* Page heading */}
      <h2 className="font-bold mb-4">
        Provider Dashboard
      </h2>

      {/* List of bookings */}
      {bookings.map((b) => (
        <div
          key={b._id} // Unique key for React
          className="bg-white p-3 shadow mb-2"
        >
          {/* Booking details */}
          <p>
            {b.user.name} - {b.service.title}
          </p>

          {/* Booking status */}
          <p>Status: {b.status}</p>

          {/* Show action button only for pending bookings */}
          {b.status === "pending" && (
            <button
              onClick={() =>
                update(b._id, "accepted")
              }
              className="bg-green-600 text-white px-3 py-1 rounded mr-2"
            >
              Accept
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
