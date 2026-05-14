// Importing express framework to create service related routes
import express from "express";

// Importing authentication middleware to protect routes
import protect from "../middleware/authMiddleware.js";

// Importing role-based authorization middleware
import authorizeRoles from "../middleware/roleMiddleware.js";

// Importing service controller functions
import {
  createService,
  getServices,
  getMyServices,
  deleteService,
} from "../controllers/service.controller.js";

// Creating a new router instance
const router = express.Router();

// Route to get all available services (public access)
router.get("/", getServices);

// Route for provider to get only their own services
router.get("/my", protect, authorizeRoles("provider"), getMyServices);

// Route for provider to create a new service
router.post("/", protect, authorizeRoles("provider"), createService);

// Route for provider to delete their own service
router.delete("/:id", protect, authorizeRoles("provider"), deleteService);


// Exporting router to use in main app file
export default router;
