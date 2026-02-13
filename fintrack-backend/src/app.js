// src/app.js
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth-routes.js";
import marketRoutes from "./routes/market-routes.js";
import portfolioRoutes from "./routes/portfolio-routes.js";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

dotenv.config();
connectDB();



const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/market", marketRoutes);
app.use("/api/portfolio", portfolioRoutes);

app.get("/", (req, res) => {
  res.send("🚀 FinTrack API running");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🔥 Server running on http://localhost:${PORT}`);
});
