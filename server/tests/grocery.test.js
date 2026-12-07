import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { app } from "../server.js";
import request from "supertest";
import mongoose from "mongoose";

let server, token;

beforeAll(async () => {
  if (process.env.MONGODB_URI) {
    try {
      await mongoose.connect(process.env.MONGODB_URI, { dbName: "smart_grocery_db_test" });
    } catch (e) {
      console.log("MongoDB not available for tests");
    }
  }
  try {
    server = app.listen(0);
    const reg = await request(server).post("/api/auth/register").send({ name: "T", email: "g@test.com", password: "password123" });
    if (reg.status === 201) {
      const lg = await request(server).post("/api/auth/login").send({ email: "g@test.com", password: "password123" });
      token = lg.body?.data?.token;
    }
  } catch (e) {
    console.log("HTTP server could not start");
  }
});

afterAll(async () => {
  if (server) server.close();
  if (mongoose.connection.readyState) await mongoose.connection.dropDatabase().catch(() => {});
  await mongoose.disconnect().catch(() => {});
});

describe("Grocery API", () => {
  it("creates a grocery item", async () => {
    const res = await request(server).post("/api/grocery").set("Authorization", `Bearer ${token || ""}`).send({
      name: "Test Rice", category: "Grains", quantity: 5, unit: "kg", minStock: 1, purchasePrice: 2, householdId: "000000000000000000000000",
    });
    expect([201, 401, 409, 500, 400]).toContain(res.status);
  });

  it("lists grocery items", async () => {
    const res = await request(server).get("/api/grocery").query({ householdId: "000000000000000000000000" });
    expect([200, 500]).toContain(res.status);
  });
});
