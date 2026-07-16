import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa"


import API from "../services/api";
import toast from "react-hot-toast";

import Navbar from "./Navbar";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user", // default role is user
  });

  const [loading, setLoading] = useState(false);
  const [show, setisShow] = useState(true);

  const register = async () => {
    if (loading) return;

    if (!form.name || !form.email || !form.password) {
      toast.error("All fields are required");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/register", form);

      const { user, token } = res.data;

      if (user && token) {
        // Save important data in localStorage
        localStorage.setItem("token", token);
        localStorage.setItem("role", user.role);
        localStorage.setItem("username", user.name);

        toast.success("Registered successfully");

        // Redirect user based on role
        navigate(
          user.role === "provider" ? "/provider-dashboard" : "/user-dashboard",
        );
      } else {
        toast.success("Registered successfully");
        navigate("/login");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen flex items-center justify-center bg-[#EFF6FF] p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Create Account</h1>
            <p className="text-gray-600">Join our community today</p>
          </div>

          <div className="space-y-4">
            <input
              className="w-full px-4 py-3 border rounded-lg"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              className="w-full px-4 py-3 border rounded-lg"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
              type={show ? 'password' : 'text'}
              className="w-full px-4 py-3 border rounded-lg"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />{" "}
            <button
              className="relative bottom-12 left-88"
              onClick={() => setisShow(!show)}
            >
              {show ? <FaEye /> : <FaEyeSlash />}
            </button>
            <select
              className="w-full px-4 py-3 border rounded-lg bg-white"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              <option value="user">👤 Service User</option>
              <option value="provider">🔧 Service Provider</option>
            </select>
          </div>

          <button
            onClick={register}
            disabled={loading}
            className="w-full mt-6 py-3 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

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
