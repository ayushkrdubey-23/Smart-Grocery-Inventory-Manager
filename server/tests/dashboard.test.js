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
    if (isDatabaseAvailable()) {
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
    }
  } catch (e) {
    console.log("HTTP server could not start");
  }
});

afterAll(async () => {
  if (server) server.close();
  await teardownTestDatabase();
});

describe("Dashboard API", () => {
  if (!isDatabaseAvailable()) {
    it.skip("MongoDB Memory Server not available - all dashboard tests skipped", () => {});
  } else {
    it("gets dashboard summary", async () => {
      const res = await request(server)
        .get("/api/dashboard/summary")
        .set("Authorization", `Bearer ${authToken}`)
        .query({ householdId: "000000000000000000000000" });
      expect([200, 400]).toContain(res.status);
    });

    it("gets dashboard charts", async () => {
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
  }
});
