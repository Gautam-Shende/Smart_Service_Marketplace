// React hook for managing component state
import { useState } from "react";

// API service for backend requests
import API from "../services/api";

// Toast notifications for user feedback
import toast from "react-hot-toast";

// Icons used in the UI
import {
  FaPlus,
  FaSpinner,
  FaTag,
  FaFileAlt,
  FaRupeeSign,
} from "react-icons/fa";

// Navbar component
import Navbar from "../components/Navbar";

// Link component for navigation
import { Link } from "react-router-dom";

export default function AddService({ onServiceAdded }) {
  // Form state for service details
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
  });

  // Loading state for submit button
  const [loading, setLoading] = useState(false);

  // Function to submit new service
  const addService = async () => {
    // Basic validation
    if (!form.title || !form.description || !form.price) {
      toast.error("All fields are required");
      return;
    }

    // Price validation
    if (form.price <= 0) {
      toast.error("Price must be greater than zero");
      return;
    }

    try {
      // Enable loading state
      setLoading(true);

      // Send service data to backend
      const response = await API.post("/services", form);

      if (response.data) {
        toast.success("Service added successfully!");

        // Reset form after success
        setForm({ title: "", description: "", price: "" });

        // Call parent callback if provided
        if (onServiceAdded && typeof onServiceAdded === "function") {
          try {
            onServiceAdded();
          } catch (callbackError) {
            // Log callback error without breaking the flow
            console.error("Callback error:", callbackError);
          }
        }
      }
    } catch (err) {
      // Handle API errors
      console.error("API Error:", err);
      toast.error(err.response?.data?.message || "Failed to add service");
    } finally {
      // Disable loading state
      setLoading(false);
    }
  };

  return (
    <>
      {/* Top navigation bar */}
      <Navbar />

      {/* Page container */}
      <div className="min-h-screen bg-[#e6f0ff] p-4">
        <div className="max-w-md mx-auto">

          {/* Card header */}
          <div className="bg-[#3a55cc] rounded-t-2xl p-6 text-white">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-3 rounded-xl">
                <FaPlus className="text-2xl" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Add Service</h1>
                <p className="text-blue-100 text-sm">
                  Create a new service offering
                </p>
              </div>
            </div>
          </div>

          {/* Form card */}
          <div className="bg-white rounded-b-2xl shadow-xl p-6">
            <div className="space-y-4">

              {/* Service title input */}
              <div>
                <label className="flex items-center gap-2 text-gray-700 font-medium mb-1">
                  <FaTag className="text-blue-500" />
                  Service Title
                </label>
                <input
                  className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  placeholder="e.g., Website Development"
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                />
              </div>

              {/* Service description input */}
              <div>
                <label className="flex items-center gap-2 text-gray-700 font-medium mb-1">
                  <FaFileAlt className="text-blue-500" />
                  Description
                </label>
                <textarea
                  className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none"
                  placeholder="Describe your service..."
                  rows="3"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />
              </div>

              {/* Price input */}
              <div>
                <label className="flex items-center gap-2 text-gray-700 font-medium mb-1">
                  <FaRupeeSign className="text-blue-500" />
                  Price
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                    ₹
                  </div>
                  <input
                    type="number"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="0.00"
                    min="0"
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Submit button */}
              <button
                onClick={addService}
                disabled={loading}
                className="w-full bg-[#3a55cc] text-white py-3.5 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed mt-6 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    Adding Service...
                  </>
                ) : (
                  <>
                    <FaPlus />
                    Add Service
                  </>
                )}
              </button>

              {/* Link to provider services */}
              <Link to="/provider-dashboard">
                <div className="bg-blue-50 text-blue-400 rounded-lg text-center p-4 border border-blue-100 mt-4">
                  Your Services
                </div>
              </Link>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}
