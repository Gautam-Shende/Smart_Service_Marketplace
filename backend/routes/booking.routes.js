// Importing express framework to create booking related routes
import express from "express";

// Importing authentication middleware to protect routes
import protect from "../middleware/authMiddleware.js";

// Importing role-based authorization middleware
import authorizeRoles from "../middleware/roleMiddleware.js";

// Importing booking controller functions
import {
  createBooking,
  acceptBooking,
  providerCancelBooking,
  cancelBooking,
  getProviderBookings,
  getUserBookings,
} from "../controllers/booking.controller.js";

// Creating a new router instance
const router = express.Router();

// ======================= PROVIDER BOOKING ROUTES =======================

// Route for provider to get all their bookings
router.get("/provider", protect, authorizeRoles("provider"), getProviderBookings);

// Route for provider to accept a booking
router.put(
  "/provider/accept/:id",
  protect,
  authorizeRoles("provider"),
  acceptBooking
);

// Route for provider to cancel a booking
router.put(
  "/provider/cancel/:id",
  protect,
  authorizeRoles("provider"),
  providerCancelBooking
);

// ======================= USER BOOKING ROUTES =======================

// Route for user to get all their bookings
router.get("/user", protect, authorizeRoles("user"), getUserBookings);

// Route for user to cancel their booking
router.put("/cancel/:id", protect, authorizeRoles("user"), cancelBooking);

// Route for user to create a new booking
router.post("/", protect, createBooking);

// Exporting router to use in main app file
export default router;
