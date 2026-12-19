import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
      required: true,
    },
    image: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true, // фиксирует время
  }
);

export default mongoose.model("Category", categorySchema);
