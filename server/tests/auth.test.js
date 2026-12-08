import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { app } from "../server.js";
import request from "supertest";
import { setupTestDatabase, teardownTestDatabase, isDatabaseAvailable } from "./setup.js";

let server;
let authToken;

beforeAll(async () => {
  await setupTestDatabase();
  try {
    server = app.listen(0);
  } catch (e) {
    console.log("HTTP server could not start");
  }
});

afterAll(async () => {
  if (server) server.close();
  await teardownTestDatabase();
});

describe("Auth API", () => {
  if (!isDatabaseAvailable()) {
    it.skip("MongoDB Memory Server not available - all auth tests skipped", () => {});
  } else {
    it("registers a new user and returns 201", async () => {
      const res = await request(server).post("/api/auth/register").send({
        name: "Test User",
        email: "test@example.com",
        password: "password123",
      });
      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.token).toBeDefined();
      authToken = res.body.data.token;
    });

    it("rejects duplicate registration with 409", async () => {
      const res = await request(server).post("/api/auth/register").send({
        name: "Test User",
        email: "test@example.com",
        password: "password123",
      });
      expect(res.status).toBe(409);
      expect(res.body.success).toBe(false);
    });

    it("logs in and returns 200 with JWT", async () => {
      const res = await request(server).post("/api/auth/login").send({
        email: "test@example.com",
        password: "password123",
      });
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.token).toBeDefined();
      authToken = res.body.data.token;
    });

    it("rejects invalid credentials with 401", async () => {
      const res = await request(server).post("/api/auth/login").send({
        email: "test@example.com",
        password: "wrongpassword",
      });
      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    it("rejects missing token with 401", async () => {
      const res = await request(server).get("/api/auth/me");
      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    it("returns user profile with valid token", async () => {
      const res = await request(server)
        .get("/api/auth/me")
        .set("Authorization", `Bearer ${authToken}`);
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    });
  }
});
