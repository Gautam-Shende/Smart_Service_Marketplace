// Importing mongoose library to define schema and model
import mongoose from "mongoose";

// Importing bcrypt to securely hash and compare passwords
import bcrypt from "bcryptjs";

// Defining schema structure for users collection
const userSchema = new mongoose.Schema(
  {
    // Storing full name of the user
    name: {
      type: String,
      required: true,
    },

    // Storing unique email address of the user
    email: {
      type: String,
      required: true,
      unique: true,
    },

    // Storing encrypted password of the user
    password: {
      type: String,
      required: true,
    },

    // Defining role of the user for access control
    role: {
      type: String,
      enum: ["user", "provider", "admin"],
      default: "user",
    },
  },
  {
    // Automatically adds createdAt and updatedAt timestamps
    timestamps: true,
  }
);

// Hashing password before saving user data to database
userSchema.pre("save", async function () {
  // Skipping hashing if password is not changed
  if (!this.isModified("password")) return;

  // Encrypting password using bcrypt
  this.password = await bcrypt.hash(this.password, 10);
});

// Method to compare entered password with stored hashed password
userSchema.methods.comparePassword = function (password) {
  return bcrypt.compare(password, this.password);
};

// Exporting User model to use across the application
export default mongoose.model("User", userSchema);
