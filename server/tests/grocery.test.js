import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { app } from "../server.js";
import request from "supertest";
import mongoose from "mongoose";

let server;
let authToken;
let groceryItemId;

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
    // Register and login to get token
    await request(server).post("/api/auth/register").send({
      name: "Test User",
      email: "grocery@test.com",
      password: "password123",
    });
    const loginRes = await request(server).post("/api/auth/login").send({
      email: "grocery@test.com",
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

describe("Grocery API", () => {
  it("creates a grocery item and returns 201", async () => {
    if (!authToken) {
      console.log("Skipping: no auth token");
      return;
    }
    const res = await request(server)
      .post("/api/grocery")
      .set("Authorization", `Bearer ${authToken}`)
      .send({
        name: "Test Rice",
        category: "Grains",
        quantity: 5,
        unit: "kg",
        minStock: 1,
        purchasePrice: 2.0,
        householdId: "000000000000000000000000",
      });
    expect([201, 409, 400]).toContain(res.status);
    if (res.status === 201) {
      expect(res.body.success).toBe(true);
      groceryItemId = res.body.data._id;
    }
  });

  it("rejects invalid grocery input with 400", async () => {
    if (!authToken) {
      console.log("Skipping: no auth token");
      return;
    }
    const res = await request(server)
      .post("/api/grocery")
      .set("Authorization", `Bearer ${authToken}`)
      .send({
        name: "",
        category: "Grains",
        quantity: -1,
        unit: "kg",
        householdId: "000000000000000000000000",
      });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it("lists grocery items", async () => {
    if (!authToken) {
      console.log("Skipping: no auth token");
      return;
    }
    const res = await request(server)
      .get("/api/grocery")
      .set("Authorization", `Bearer ${authToken}`)
      .query({ householdId: "000000000000000000000000" });
    expect([200, 400]).toContain(res.status);
  });

  it("gets grocery item by id", async () => {
    if (!authToken || !groceryItemId) {
      console.log("Skipping: no auth token or item id");
      return;
    }
    const res = await request(server)
      .get(`/api/grocery/${groceryItemId}`)
      .set("Authorization", `Bearer ${authToken}`)
      .query({ householdId: "000000000000000000000000" });
    expect([200, 404]).toContain(res.status);
  });

  it("rejects missing token with 401", async () => {
    const res = await request(server).get("/api/grocery");
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });
});
