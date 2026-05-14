import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    title: String,

    description: String,

    price: Number,

    provider: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Service", serviceSchema);
