// Importing User model to interact with users collection in database
import User from "../models/User.js";

// Importing jsonwebtoken package to create and verify JWT tokens
import jwt from "jsonwebtoken";

// Function to generate JWT token using user ID
const generateToken = (id) => {
  // Creating a token with user id and setting expiry to 7 days
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// Controller function to handle user registration
export const register = async (req, res) => {
  // Extracting user details from request body
  const { name, email, password, role } = req.body;

  // Checking if a user already exists with the given email
  const userExists = await User.findOne({ email });
  if (userExists) {
    // Sending error response if user already exists
    return res.status(400).json({ message: "User already exists" });
  }

  // Creating a new user in the database
  const user = await User.create({ name, email, password, role });

  // Sending success response with token and user data
  res.status(201).json({
    token: generateToken(user._id),
    user,
  });
};

// Controller function to handle user login
export const login = async (req, res) => {
  // Extracting login credentials from request body
  const { email, password } = req.body;

  // Finding user in database using email
  const user = await User.findOne({ email });

  // Validating user existence and password correctness
  if (!user || !(await user.comparePassword(password))) {
    // Sending error response for invalid login details
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // Sending success response with token and user data
  res.json({
    token: generateToken(user._id),
    user,
  });
};
