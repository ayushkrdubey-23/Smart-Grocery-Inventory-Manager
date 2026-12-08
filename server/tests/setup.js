import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";

let mongod = null;
let memoryServerAvailable = false;

export async function setupTestDatabase() {
  try {
    mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    await mongoose.connect(uri, { dbName: "smart_grocery_db_test" });
    memoryServerAvailable = true;
    return uri;
  } catch (e) {
    console.log("MongoDB Memory Server not available, tests will be skipped:", e.message);
    memoryServerAvailable = false;
  }
}

export async function teardownTestDatabase() {
  if (memoryServerAvailable && mongod) {
    await mongoose.connection.dropDatabase().catch(() => {});
    await mongoose.disconnect().catch(() => {});
    await mongod.stop().catch(() => {});
  } else {
    await mongoose.disconnect().catch(() => {});
  }
}

export function isDatabaseAvailable() {
  return memoryServerAvailable;
}
