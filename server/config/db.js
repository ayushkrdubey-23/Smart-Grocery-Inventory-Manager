import mongoose from "mongoose";
import { env, validateEnv } from "./env.js";

let connection = null;
let isConnecting = false;
let connectionPromise = null;

export async function connectDB() {
  validateEnv();

  if (connection) {
    return connection;
  }

  if (connectionPromise) {
    return connectionPromise;
  }

  connectionPromise = (async () => {
    isConnecting = true;
    try {
      connection = await mongoose.connect(env.MONGODB_URI, {
        dbName: "smart_grocery_db",
        autoIndex: true,
        serverSelectionTimeoutMS: 10000,
        socketTimeoutMS: 45000,
        connectTimeoutMS: 10000,
      });
      console.log("MongoDB Atlas connected: smart_grocery_db");
      return connection;
    } catch (error) {
      isConnecting = false;
      connection = null;
      connectionPromise = null;
      const safeMessage = error.message.replace(env.MONGODB_URI || "", "[REDACTED]");
      console.error("MongoDB connection error:", safeMessage);
      throw error;
    } finally {
      isConnecting = false;
    }
  })();

  return connectionPromise;
}

export async function disconnectDB() {
  if (connection) {
    await mongoose.connection.close();
    connection = null;
    connectionPromise = null;
    console.log("MongoDB disconnected");
  }
}

export function getConnection() {
  return connection;
}

export function isConnected() {
  return connection != null && mongoose.connection.readyState === 1;
}

mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB disconnected");
  connection = null;
  connectionPromise = null;
});

mongoose.connection.on("error", (err) => {
  const safeMessage = err.message.replace(env.MONGODB_URI || "", "[REDACTED]");
  console.error("MongoDB error:", safeMessage);
});

process.on("SIGINT", async () => {
  await disconnectDB();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  await disconnectDB();
  process.exit(0);
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
});
