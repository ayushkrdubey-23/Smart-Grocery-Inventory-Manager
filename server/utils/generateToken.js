import crypto from "crypto";
import { env } from "../config/env.js";

function base64url(obj) {
  return Buffer.from(JSON.stringify(obj))
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export function generateToken(userId) {
  const header = base64url({ alg: "HS256", typ: "JWT" });
  const now = Math.floor(Date.now() / 1000);
  const exp = now + parseExpiresIn(env.JWT_EXPIRES_IN);
  const payload = base64url({ userId, iat: now, exp });
  const sig = crypto
    .createHmac("sha256", env.JWT_SECRET)
    .update(`${header}.${payload}`)
    .digest("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
  return `${header}.${payload}.${sig}`;
}

export function verifyToken(token) {
  const [header, payload, sig] = token.split(".");
  if (!header || !payload || !sig) throw new Error("Invalid token");
  const expected = crypto
    .createHmac("sha256", env.JWT_SECRET)
    .update(`${header}.${payload}`)
    .digest("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
  if (sig !== expected) throw new Error("Invalid signature");
  const data = JSON.parse(Buffer.from(payload, "base64").toString());
  if (data.exp && Date.now() >= data.exp * 1000) throw new Error("Token expired");
  return data;
}

function parseExpiresIn(str) {
  const match = String(str).match(/^(\d+)([smhd])$/);
  if (!match) return 7 * 24 * 60 * 60;
  const num = parseInt(match[1], 10);
  const unit = match[2];
  const mult = { s: 1, m: 60, h: 3600, d: 86400 }[unit];
  return num * mult;
}
