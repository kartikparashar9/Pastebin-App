import express from "express";
import cors from "cors";
import helmet from "helmet";
import pasteRoutes from "./routes/paste.routes.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import { limiter } from "./middlewares/ratelimit.middleware.js";

const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL || "https://pastebin1.netlify.app/",
    credentials: true,
  }),
);

// Request body parsing
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

app.use("/api", limiter);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Pastebin API is running",
  });
});

// Health check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Pastebin API is running",
  });
});

// API routes
app.use("/api/pastes", pasteRoutes);

// Handle undefined routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Centralized error handling
app.use(errorMiddleware);

export default app;
