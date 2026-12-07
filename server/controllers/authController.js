import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateToken.js";
import User from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) throw new ApiError(409, "Email already registered");
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });
  const token = generateToken(user._id);
  ApiResponse(res, 201, { user: { id: user._id, name: user.name, email: user.email }, token }, "Registered successfully");
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) throw new ApiError(401, "Invalid credentials");
  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new ApiError(401, "Invalid credentials");
  const token = generateToken(user._id);
  ApiResponse(res, 200, { user: { id: user._id, name: user.name, email: user.email, role: user.role, householdId: user.householdId }, token }, "Logged in successfully");
});

export const logout = asyncHandler(async (_req, res) => {
  ApiResponse(res, 200, null, "Logged out successfully");
});

export const me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.userId).select("-password");
  if (!user) throw new ApiError(404, "User not found");
  ApiResponse(res, 200, user, "User profile");
});

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user.userId);
  if (!user) throw new ApiError(404, "User not found");
  const match = await bcrypt.compare(currentPassword, user.password);
  if (!match) throw new ApiError(401, "Current password incorrect");
  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();
  ApiResponse(res, 200, null, "Password changed successfully");
});
