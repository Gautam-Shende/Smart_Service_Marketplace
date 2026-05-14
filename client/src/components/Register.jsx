// React useState hook to manage form data and loading state
import { useState } from "react";

// React Router for navigation and links
import { Link, useNavigate } from "react-router-dom";

// API service to communicate with backend
import API from "../services/api";

// Toast notifications for success and error messages
import toast from "react-hot-toast";

// Navbar component
import Navbar from "./Navbar";

// Register component
export default function Register() {
  // Used to redirect user after successful registration
  const navigate = useNavigate();

  // Form state to store user input values
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user", // default role is user
  });

  // Loading state to disable button and show progress text
  const [loading, setLoading] = useState(false);

  // Function called when user clicks on Create Account
  const register = async () => {
    // Prevent multiple requests while loading
    if (loading) return;

    // Basic validation to check empty fields
    if (!form.name || !form.email || !form.password) {
      toast.error("All fields are required");
      return;
    }

    try {
      // Set loading true before API call
      setLoading(true);

      // Send register request to backend
      const res = await API.post("/auth/register", form);

      // Extract user and token from response
      const { user, token } = res.data;

      // If user and token both are received
      if (user && token) {
        // Save important data in localStorage
        localStorage.setItem("token", token);
        localStorage.setItem("role", user.role);
        localStorage.setItem("username", user.name);

        toast.success("Registered successfully");

        // Redirect user based on role
        navigate(
          user.role === "provider"
            ? "/provider-dashboard"
            : "/user-dashboard"
        );
      } else {
        // Fallback if token is missing
        toast.success("Registered successfully");
        navigate("/login");
      }
    } catch (err) {
      // Show backend error message or default error
      toast.error(
        err?.response?.data?.message || "Registration failed"
      );
    } finally {
      // Reset loading state after request completes
      setLoading(false);
    }
  };

  return (
    <>
      {/* Top navigation bar */}
      <Navbar />

      {/* Main page container */}
      <div className="min-h-screen flex items-center justify-center bg-[#EFF6FF] p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">

          {/* Page heading */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Create Account
            </h1>
            <p className="text-gray-600">
              Join our community today
            </p>
          </div>

          {/* Form inputs */}
          <div className="space-y-4">

            {/* Name input field */}
            <input
              className="w-full px-4 py-3 border rounded-lg"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            {/* Email input field */}
            <input
              className="w-full px-4 py-3 border rounded-lg"
              placeholder="Email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />

            {/* Password input field */}
            <input
              type="password"
              className="w-full px-4 py-3 border rounded-lg"
              placeholder="Password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />

            {/* Role dropdown */}
            <select
              className="w-full px-4 py-3 border rounded-lg bg-white"
              value={form.role}
              onChange={(e) =>
                setForm({ ...form, role: e.target.value })
              }
            >
              <option value="user">👤 Service User</option>
              <option value="provider">🔧 Service Provider</option>
            </select>
          </div>

          {/* Submit button */}
          <button
            onClick={register}
            disabled={loading}
            className="w-full mt-6 py-3 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          {/* Login redirect link */}
          <p className="text-center text-sm mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 font-medium">
              Sign in
            </Link>
          </p>

        </div>
      </div>
    </>
  );
}
