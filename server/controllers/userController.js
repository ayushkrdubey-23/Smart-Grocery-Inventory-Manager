import User from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.userId).select("-password");
  if (!user) throw new ApiError(404, "User not found");
  ApiResponse(res, 200, user, "Profile fetched");
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { name, email, preferences } = req.body;
  const user = await User.findByIdAndUpdate(req.user.userId, { name, email, preferences }, { new: true }).select("-password");
  if (!user) throw new ApiError(404, "User not found");
  ApiResponse(res, 200, user, "Profile updated");
});
