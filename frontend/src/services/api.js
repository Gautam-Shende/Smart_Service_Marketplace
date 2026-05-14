import axios from "axios";

// Create a reusable axios instance with base API URL
const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Attach token to every request if user is logged in
API.interceptors.request.use((req) => {
  // Get auth token from local storage
  const token = localStorage.getItem("token");

  // If token exists, add it to request headers
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  // Return the modified request
  return req;
});

export default API;
