// Importing jsonwebtoken package to verify JWT tokens
import jwt from "jsonwebtoken";

// Importing User model to fetch logged-in user details
import User from "../models/User.js";

// Middleware to protect routes and allow only authenticated users
const protect = async (req, res, next) => {
  // Variable to store token extracted from request headers
  let token;

  // Checking if authorization header exists and starts with Bearer
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    // Extracting token from Authorization header
    token = req.headers.authorization.split(" ")[1];
  }

  // Returning error if token is not provided
  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  try {
    // Verifying token using secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetching user details from database and excluding password
    req.user = await User.findById(decoded.id).select("-password");

    // Moving request to the next middleware or controller
    next();
  } catch (error) {
    // Sending error response if token is invalid or expired
    res.status(401).json({ message: "Invalid token" });
  }
};

// Exporting middleware to use in protected routes
export default protect;
