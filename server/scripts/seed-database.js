import { connectDB } from "../config/db.js";
import seed from "../seeders/seed.js";

connectDB()
  .then(() => seed())
  .catch((err) => {
    console.error("Seed failed:", err.message);
    process.exit(1);
  });
