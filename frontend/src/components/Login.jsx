// Importing React useState hook for state management
import { useState } from "react";

// Importing Link and useNavigate from react-router-dom for routing
import { Link, useNavigate } from "react-router-dom";

// Importing API helper to make HTTP requests
import API from "../services/api";

// Importing toast notifications
import toast from "react-hot-toast";

// Importing Navbar component
import Navbar from "./Navbar";

// Login page component
const Login = () => {
  // State to store email input
  const [email, setEmail] = useState("");

  // State to store password input
  const [password, setPassword] = useState("");

  // Navigation hook to redirect after login
  const navigate = useNavigate();

  // Function to handle login
  const login = async () => {
    try {
      // Sending login request to backend
      const res = await API.post("/auth/login", { email, password });
      const { token, user } = res.data;

      // Saving token and user info in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("role", user.role);
      localStorage.setItem("username", user.name);

      // Show success message
      toast.success("Login successful");

      // Redirect user based on role
      if (user.role === "provider") {
        navigate("/provider-dashboard");
      } else {
        navigate("/user-dashboard");
      }
    } catch (err) {
      // Show error if credentials are invalid
      toast.error("Invalid credentials");
    }
  };

  return (
    <>
      {/* Navbar at the top */}
      <Navbar />

      {/* Main container */}
      <div className="min-h-screen flex items-center justify-center bg-[#DBEAFE] p-4">
        {/* Card container */}
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
          {/* Heading */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome Back
            </h1>
            <p className="text-gray-600">Sign in to your account</p>
          </div>

          {/* Input fields */}
          <div className="space-y-4">
            {/* Email field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Password field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {/* Sign In button */}
          <button
            onClick={login}
            className="w-full mt-6 py-3 rounded-md font-semibold text-white bg-[#2563EB] shadow-md hover:bg-[#1D4ED8] hover:shadow-lg transition-all duration-300"
          >
            Sign In
          </button>

          {/* Link to register page */}
          <div className="text-center mt-6">
            <p className="text-gray-600 text-sm">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-blue-600 font-medium hover:text-blue-800"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

// exporting Login function
export default Login;