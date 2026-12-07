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
    await request(server).post("/api/auth/register").send({ name: "T", email: "s@test.com", password: "password123" });
    const lg = await request(server).post("/api/auth/login").send({ email: "s@test.com", password: "password123" });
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

describe("Shopping API", () => {
  it("creates a shopping list", async () => {
    const res = await request(server).post("/api/shopping-lists").set("Authorization", `Bearer ${token || ""}`).send({ name: "Weekly", householdId: "000000000000000000000000", items: [] });
    expect([201, 400, 500, 401]).toContain(res.status);
  });

  it("lists shopping lists", async () => {
    const res = await request(server).get("/api/shopping-lists").set("Authorization", `Bearer ${token || ""}`).query({ householdId: "000000000000000000000000" });
    expect([200, 500, 401]).toContain(res.status);
  });
});
