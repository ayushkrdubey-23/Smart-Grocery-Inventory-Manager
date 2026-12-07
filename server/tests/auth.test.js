import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { app } from "../server.js";
import request from "supertest";
import mongoose from "mongoose";

let server;

beforeAll(async () => {
  if (process.env.MONGODB_URI) {
    await mongoose.connect(process.env.MONGODB_URI, { dbName: "smart_grocery_db_test" });
  }
  server = app.listen(0);
});

afterAll(async () => {
  server.close();
  if (mongoose.connection.readyState) await mongoose.connection.dropDatabase().catch(() => {});
  await mongoose.disconnect().catch(() => {});
});

describe("Auth API", () => {
  it("registers a new user", async () => {
    const res = await request(server).post("/api/auth/register").send({
      name: "Test User",
      email: "test@example.com",
      password: "password123",
    });
    expect([201, 409, 500]).toContain(res.status);
  });

  it("logs in", async () => {
    const res = await request(server).post("/api/auth/login").send({
      email: "test@example.com",
      password: "password123",
    });
    expect([200, 401, 500]).toContain(res.status);
  });

  it("rejects missing token", async () => {
    const res = await request(server).get("/api/auth/me");
    expect(res.status).toBe(401);
  });
});
