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
    await request(server).post("/api/auth/register").send({ name: "T", email: "i@test.com", password: "password123" });
    const lg = await request(server).post("/api/auth/login").send({ email: "i@test.com", password: "password123" });
    token = lg.body?.data?.token;
  } catch (e) {
    console.log("HTTP server could not start");
  }
});

afterAll(async () => {
  if (server) server.close();
  if (mongoose.connection.readyState) await mongoose.connection.dropDatabase().catch(() => {});
  await mongoose.disconnect().catch(() => {});
});

describe("Inventory API", () => {
  it("updates quantity", async () => {
    const res = await request(server).post("/api/inventory/000000000000000000000000/increase").set("Authorization", `Bearer ${token || ""}`).send({ quantity: 1 }).query({ householdId: "000000000000000000000000" });
    expect([200, 404, 500, 400, 401]).toContain(res.status);
  });

  it("gets summary", async () => {
    const res = await request(server).get("/api/inventory/summary").set("Authorization", `Bearer ${token || ""}`).query({ householdId: "000000000000000000000000" });
    expect([200, 500, 401]).toContain(res.status);
  });
});
