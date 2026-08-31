import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";

import { connectDB } from "./config/db.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

import authRoutes from "./routes/auth.js";
import profileRoutes from "./routes/profile.js";
import skillsRoutes from "./routes/skills.js";
import progressRoutes from "./routes/progress.js";
import aiRoutes from "./routes/ai.js";
import streakRoutes from "./routes/streak.js";
import roadmapRoutes from "./routes/roadmap.js";
import projectRoutes from "./routes/projects.js";

dotenv.config();

const app = express();

// ===============================
// MIDDLEWARE
// ===============================
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// ===============================
// ROUTES
// ===============================
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/skills", skillsRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/streak", streakRoutes);
app.use("/api/roadmap", roadmapRoutes);
app.use("/api/projects", projectRoutes);

app.use(notFound);
app.use(errorHandler);

// ===============================
// START
// ===============================
const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
  console.log(`AI Learning Hub API running on port ${PORT}`);
});
