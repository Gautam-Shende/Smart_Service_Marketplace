// Importing mongoose library to define schema and model
import mongoose from "mongoose";

// Defining schema structure for booking collection
const bookingSchema = new mongoose.Schema(
  {
    // Storing reference of the user who created the booking
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Storing reference of the booked service
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: true,
    },

    // Storing reference of the service provider
    provider: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Tracking current status of the booking
    status: {
      type: String,
      enum: ["pending", "accepted", "cancelled"],
      default: "pending",
    },
  },
  {
    // Automatically adds createdAt and updatedAt timestamps
    timestamps: true,
  }
);

// Exporting Booking model to use across the application
export default mongoose.model("Booking", bookingSchema);
