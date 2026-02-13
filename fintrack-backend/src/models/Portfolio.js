import mongoose from "mongoose";

const portfolioSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    symbol: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 0,
    },
    buyPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    buyDate: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Evita duplicar el mismo activo por usuario
portfolioSchema.index({ user: 1, symbol: 1 }, { unique: true });

export default mongoose.model("Portfolio", portfolioSchema);
