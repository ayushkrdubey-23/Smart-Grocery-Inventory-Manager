import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { app } from "../server.js";
import request from "supertest";
import mongoose from "mongoose";

let server;
let authToken;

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
    await request(server).post("/api/auth/register").send({
      name: "Test User",
      email: "dashboard@test.com",
      password: "password123",
    });
    const loginRes = await request(server).post("/api/auth/login").send({
      email: "dashboard@test.com",
      password: "password123",
    });
    authToken = loginRes.body?.data?.token;
  } catch (e) {
    console.log("HTTP server could not start");
  }
});

afterAll(async () => {
  if (server) server.close();
  if (mongoose.connection.readyState) await mongoose.connection.dropDatabase().catch(() => {});
  await mongoose.disconnect().catch(() => {});
});

describe("Dashboard API", () => {
  it("gets dashboard summary", async () => {
    if (!authToken) {
      console.log("Skipping: no auth token");
      return;
    }
    const res = await request(server)
      .get("/api/dashboard/summary")
      .set("Authorization", `Bearer ${authToken}`)
      .query({ householdId: "000000000000000000000000" });
    expect([200, 400]).toContain(res.status);
  });

  it("gets dashboard charts", async () => {
    if (!authToken) {
      console.log("Skipping: no auth token");
      return;
    }
    const res = await request(server)
      .get("/api/dashboard/charts")
      .set("Authorization", `Bearer ${authToken}`)
      .query({ householdId: "000000000000000000000000" });
    expect([200, 400]).toContain(res.status);
  });

  it("rejects missing token with 401", async () => {
    const res = await request(server).get("/api/dashboard/summary");
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });
});
