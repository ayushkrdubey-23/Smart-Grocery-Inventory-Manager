import mongoose from "mongoose";
import { env, validateEnv } from "./env.js";

let connection = null;
let isConnecting = false;

export async function connectDB() {
  validateEnv();

  if (connection) {
    return connection;
  }

  if (isConnecting) {
    while (isConnecting) {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    return connection;
  }

  isConnecting = true;

  try {
    connection = await mongoose.connect(env.MONGODB_URI, {
      dbName: "smart_grocery_db",
      autoIndex: true,
    });
    console.log("MongoDB Atlas connected: smart_grocery_db");
    return connection;
  } catch (error) {
    isConnecting = false;
    connection = null;
    console.error("MongoDB connection error:", error.message);
    throw error;
  } finally {
    isConnecting = false;
  }
}

export async function disconnectDB() {
  if (connection) {
    await mongoose.connection.close();
    connection = null;
    console.log("MongoDB disconnected");
  }
}

export function getConnection() {
  return connection;
}

mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB disconnected");
});

mongoose.connection.on("error", (err) => {
  console.error("MongoDB error:", err.message);
});

process.on("SIGINT", async () => {
  await disconnectDB();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  await disconnectDB();
  process.exit(0);
});
