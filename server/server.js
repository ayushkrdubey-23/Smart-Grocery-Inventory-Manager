import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import cookieParser from "cookie-parser";
import { env } from "./config/env.js";
import { connectDB, disconnectDB, isConnected } from "./config/db.js";
import { corsOptions } from "./config/cors.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import groceryRoutes from "./routes/groceryRoutes.js";
import inventoryRoutes from "./routes/inventoryRoutes.js";
import shoppingRoutes from "./routes/shoppingRoutes.js";
import alertRoutes from "./routes/alertRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import recipeRoutes from "./routes/recipeRoutes.js";
import householdRoutes from "./routes/householdRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import barcodeRoutes from "./routes/barcodeRoutes.js";
import receiptRoutes from "./routes/receiptRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import errorMiddleware, { notFoundHandler } from "./middleware/errorMiddleware.js";

const app = express();

// Trust proxy for secure cookies behind reverse proxy
app.set("trust proxy", 1);

// Security middleware
app.use(helmet());
app.use(cors(corsOptions));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());

// Rate limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many requests, please try again later." },
});
app.use("/api", apiLimiter);

// Health check
app.get("/api/health", async (_req, res) => {
  const dbConnected = isConnected();
  res.json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString(),
    database: dbConnected ? "connected" : "disconnected",
  });
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/grocery", groceryRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/shopping-lists", shoppingRoutes);
app.use("/api/alerts", alertRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/recipes", recipeRoutes);
app.use("/api/households", householdRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/barcode", barcodeRoutes);
app.use("/api/receipts", receiptRoutes);
app.use("/api/analytics", reportRoutes);
app.use("/api/reports", reportRoutes);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Centralized error middleware
app.use(errorMiddleware);

async function startServer() {
  try {
    await connectDB();
  } catch (error) {
    console.error("Database connection failed, server will start without DB:", error.message);
  }
  if (!process.env.VITEST && !module.parent) {
    app.listen(env.PORT, () => {
      console.log(`Server running in ${env.NODE_ENV} mode on port ${env.PORT}`);
    });
  }
}

startServer();

export { app, disconnectDB };
