// Importing mongoose library to connect Node.js with MongoDB
import mongoose from "mongoose";

// Function for connection with MongoDB database
const connectDB = async () => {
  try {
    // Connecting to MongoDB using connection string from environment variables
    await mongoose.connect(process.env.MONGODB_URI, {
      // Defining the database name to be used
      dbName: "Smart_Service_Marketplace",
    });

    // This message confirms that database connection is successful
    console.log("MongoDB Connected");
  } catch (error) {
    // This will log any error that occurs during database connection
    console.error("DB Error:", error.message);

    // This stops the server if database connection fails
    process.exit(1);
  }
};

// Exporting the function so it can be used in other files
export default connectDB;
