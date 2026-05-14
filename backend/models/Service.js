// Importing mongoose library to define schema and interact with MongoDB
import mongoose from "mongoose";

// Defining schema structure for service collection
const serviceSchema = new mongoose.Schema(
  {
    // Storing the title or name of the service
    title: String,

    // Storing detailed description of the service
    description: String,

    // Storing price of the service
    price: Number,

    // Storing reference of the service provider
    provider: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    // Automatically adds createdAt and updatedAt timestamps
    timestamps: true,
  }
);

// Exporting Service model to use across the application
export default mongoose.model("Service", serviceSchema);
