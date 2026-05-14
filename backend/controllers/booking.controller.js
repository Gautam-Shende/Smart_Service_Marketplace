// Importing Booking model to manage booking data in database
import Booking from "../models/Booking.js";

// Importing Service model to fetch service related information
import Service from "../models/Service.js";

// ======================= USER - CREATE BOOKING =======================
export const createBooking = async (req, res) => {
  try {
    // Extracting service ID from request body
    const { serviceId } = req.body;

    // Finding the service using provided service ID
    const service = await Service.findById(serviceId);
    if (!service) return res.status(404).json({ message: "Service not found" });

    // Creating a new booking with logged-in user and service details
    const booking = await Booking.create({
      user: req.user._id,
      service: service._id,
      provider: service.provider,
      status: "pending",
    });

    // Sending success response after booking creation
    res.status(201).json({ message: "Booking created successfully", booking });
  } catch (error) {
    // Handling server or database errors
    res.status(500).json({ message: error.message });
  }
};

// ======================= PROVIDER - ACCEPT BOOKING =======================
export const acceptBooking = async (req, res) => {
  try {
    // Finding booking using booking ID from URL params
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    // Checking if logged-in user is a provider
    if (req.user.role !== "provider")
      return res.status(403).json({ message: "Only provider can accept booking" });

    // Verifying that booking belongs to the logged-in provider
    if (booking.provider.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "This booking is not assigned to you" });

    // Allowing only pending bookings to be accepted
    if (booking.status !== "pending")
      return res.status(400).json({ message: "Only pending bookings can be accepted" });

    // Updating booking status to accepted
    booking.status = "accepted";
    await booking.save();

    // Sending success response after accepting booking
    res.json({ message: "Booking accepted successfully", booking });
  } catch (error) {
    // Handling unexpected server errors
    res.status(500).json({ message: error.message });
  }
};

// ======================= PROVIDER - CANCEL BOOKING =======================
export const providerCancelBooking = async (req, res) => {
  try {
    // Finding booking using booking ID
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    // Checking if logged-in user is a provider
    if (req.user.role !== "provider")
      return res.status(403).json({ message: "Only provider can cancel booking" });

    // Ensuring booking belongs to the logged-in provider
    if (booking.provider.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "This booking is not assigned to you" });

    // Allowing cancellation only for pending bookings
    if (booking.status !== "pending")
      return res.status(400).json({ message: "Only pending bookings can be cancelled" });

    // Updating booking status to cancelled
    booking.status = "cancelled";
    await booking.save();

    // Sending success response after cancelling booking
    res.json({ message: "Booking cancelled successfully", booking });
  } catch (error) {
    // Handling server or database errors
    res.status(500).json({ message: error.message });
  }
};

// ======================= PROVIDER - GET MY BOOKINGS =======================
export const getProviderBookings = async (req, res) => {
  try {
    // Fetching all bookings assigned to the logged-in provider
    const bookings = await Booking.find({ provider: req.user._id })
      .populate("service", "title price")
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    // Sending provider bookings list as response
    res.json(bookings);
  } catch (error) {
    // Handling server errors
    res.status(500).json({ message: error.message });
  }
};

// ======================= USER - GET MY BOOKINGS =======================
export const getUserBookings = async (req, res) => {
  try {
    // Fetching all bookings created by the logged-in user
    const bookings = await Booking.find({ user: req.user._id })
      .populate("service", "title price")
      .populate("provider", "name email")
      .sort({ createdAt: -1 });

    // Sending user bookings list as response
    res.json(bookings);
  } catch (error) {
    // Handling server errors
    res.status(500).json({ message: error.message });
  }
};

// ======================= USER - CANCEL BOOKING =======================
export const cancelBooking = async (req, res) => {
  try {
    // Finding booking using booking ID
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    // Checking if logged-in user has user role
    if (req.user.role !== "user")
      return res.status(403).json({ message: "Only user can cancel booking" });

    // Ensuring booking belongs to the logged-in user
    if (booking.user.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "This booking does not belong to you" });

    // Allowing cancellation only for pending bookings
    if (booking.status !== "pending")
      return res.status(400).json({ message: "Only pending bookings can be cancelled" });

    // Updating booking status to cancelled
    booking.status = "cancelled";
    await booking.save();

    // Sending success response after cancelling booking
    res.json({ message: "Booking cancelled successfully", booking });
  } catch (error) {
    // Handling unexpected server errors
    res.status(500).json({ message: error.message });
  }
};
