import mongoose from "mongoose";

const marketQuerySchema = new mongoose.Schema(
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
    },
    type: {
      type: String,
      enum: ["QUOTE", "HISTORY"],
      required: true,
    },
    range: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.model("MarketQuery", marketQuerySchema);
