import { verifyToken } from "../utils/generateToken.js";
import { ApiError } from "../utils/ApiError.js";
import User from "../models/User.js";

export function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return next(new ApiError(401, "Authentication token required"));
  }

  try {
    const decoded = verifyToken(token);
    req.user = { userId: decoded.userId };
    next();
  } catch (error) {
    if (error.message === "Token expired") {
      return next(new ApiError(401, "Token expired"));
    }
    return next(new ApiError(401, "Invalid token"));
  }
}

export async function requireUser(req, res, next) {
  if (!req.user || !req.user.userId) {
    return next(new ApiError(401, "Authentication required"));
  }
  try {
    const user = await User.findById(req.user.userId).select("-password");
    if (!user) {
      return next(new ApiError(404, "User not found"));
    }
    req.user = user.toObject ? user.toObject() : user;
    next();
  } catch (error) {
    next(new ApiError(500, error.message));
  }
}
