// Importing Service model to manage services data in database
import Service from "../models/Service.js";

// Importing Booking model to check service related bookings
import Booking from "../models/Booking.js";

// ======================= PROVIDER - CREATE SERVICE =======================
export const createService = async (req, res) => {
  // Creating a new service using request body and logged-in provider ID
  const service = await Service.create({
    ...req.body,
    provider: req.user._id,
  });

  // Sending newly created service as response
  res.status(201).json(service);
};

// ======================= GET ALL SERVICES =======================
export const getServices = async (req, res) => {
  // Fetching all services and including provider name and email
  const services = await Service.find().populate("provider", "name email");

  // Sending services list as response
  res.json(services);
};

// ======================= PROVIDER - GET MY SERVICES =======================
export const getMyServices = async (req, res) => {
  try {
    // Fetching services created by the logged-in provider
    const services = await Service.find({
      provider: req.user._id,
    });

    // Sending provider services as response
    res.status(200).json(services);
  } catch (error) {
    // Handling error if services cannot be fetched
    res.status(500).json({ message: "Failed to fetch provider services" });
  }
};

// ======================= PROVIDER - DELETE SERVICE =======================
// This controller allows a provider to delete only their own service
export const deleteService = async (req, res) => {
  try {
    // Extracting service ID from request parameters
    const serviceId = req.params.id;

    // Finding the service using service ID
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    // Checking if the logged-in provider owns this service
    if (service.provider.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You can delete only your own service",
      });
    }

    // Checking if this service already has any bookings
    const bookingExists = await Booking.findOne({ service: serviceId });

    // Preventing deletion if service has active or past bookings
    if (bookingExists) {
      return res.status(400).json({
        message: "Service cannot be deleted because it already has bookings",
      });
    }

    // Deleting the service from database
    await service.deleteOne();

    // Sending success response after deletion
    res.status(200).json({
      message: "Service deleted successfully",
    });
  } catch (error) {
    // Handling server or database errors during deletion
    res.status(500).json({
      message: "Failed to delete service",
    });
  }
};

