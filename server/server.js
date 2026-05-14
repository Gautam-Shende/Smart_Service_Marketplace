// Importing express framework to create the server
import express from "express";

// Importing dotenv to load environment variables from .env file
import dotenv from "dotenv";

// Importing cors to allow cross-origin requests
import cors from "cors";

// Importing database connection function
import connectDB from "./config/db.js";

// Importing authentication routes
import authRoutes from "./routes/auth.routes.js";

// Importing service related routes
import serviceRoutes from "./routes/service.routes.js";

// Importing booking related routes
import bookingRoutes from "./routes/booking.routes.js";

// Loading environment variables into process.env
dotenv.config();

// Connecting application to MongoDB database
connectDB();

// Creating express application instance
const app = express();

// Enabling CORS for all incoming requests
app.use(cors());

// Enabling JSON body parsing for incoming requests
app.use(express.json());

// Mounting authentication routes
app.use("/api/auth", authRoutes);

// Mounting service routes
app.use("/api/services", serviceRoutes);

// Mounting booking routes
app.use("/api/bookings", bookingRoutes);

// Basic route to check if server is running
app.get("/", (req, res) => {
  res.send("Smart Service Marketplace API running");
});

// Starting server on port 5000
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
