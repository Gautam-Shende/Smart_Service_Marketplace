// Importing express framework to create routes
import express from "express";

// Importing authentication controller functions
import { register, login } from "../controllers/auth.controller.js";

// Creating a new router instance
const router = express.Router();

// Route to handle new user registration
router.post("/register", register);

// Route to handle user login
router.post("/login", login);

// Exporting router to use in main app file
export default router;
