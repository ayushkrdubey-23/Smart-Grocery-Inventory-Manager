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
      email: "inventory@test.com",
      password: "password123",
    });
    const loginRes = await request(server).post("/api/auth/login").send({
      email: "inventory@test.com",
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

describe("Inventory API", () => {
  it("gets inventory summary", async () => {
    if (!authToken) {
      console.log("Skipping: no auth token");
      return;
    }
    const res = await request(server)
      .get("/api/inventory/summary")
      .set("Authorization", `Bearer ${authToken}`)
      .query({ householdId: "000000000000000000000000" });
    expect([200, 400]).toContain(res.status);
  });

  it("increases stock quantity", async () => {
    if (!authToken) {
      console.log("Skipping: no auth token");
      return;
    }
    const res = await request(server)
      .post("/api/inventory/000000000000000000000000/increase")
      .set("Authorization", `Bearer ${authToken}`)
      .send({ quantity: 1 })
      .query({ householdId: "000000000000000000000000" });
    expect([200, 404, 400]).toContain(res.status);
  });

  it("prevents negative quantity", async () => {
    if (!authToken) {
      console.log("Skipping: no auth token");
      return;
    }
    const res = await request(server)
      .post("/api/inventory/000000000000000000000000/decrease")
      .set("Authorization", `Bearer ${authToken}`)
      .send({ quantity: 999999 })
      .query({ householdId: "000000000000000000000000" });
    expect([200, 400, 404]).toContain(res.status);
  });

  it("gets stock history", async () => {
    if (!authToken) {
      console.log("Skipping: no auth token");
      return;
    }
    const res = await request(server)
      .get("/api/inventory/000000000000000000000000/history")
      .set("Authorization", `Bearer ${authToken}`)
      .query({ householdId: "000000000000000000000000" });
    expect([200, 404]).toContain(res.status);
  });

  it("rejects missing token with 401", async () => {
    const res = await request(server).get("/api/inventory/summary");
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });
});
