import { connectDB } from "../config/db.js";
import seed from "../seeders/seed.js";

connectDB().then(() => seed());
