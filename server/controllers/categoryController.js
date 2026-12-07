import Category from "../models/Category.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listCategories = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const categories = await Category.find({ householdId }).sort({ name: 1 });
  ApiResponse(res, 200, categories, "Categories fetched");
});

export const createCategory = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const { name, description } = req.body;
  const existing = await Category.findOne({ householdId, name });
  if (existing) throw new ApiError(409, "Category already exists");
  const category = await Category.create({ name, description, householdId, createdBy: req.user._id });
  ApiResponse(res, 201, category, "Category created");
});

export const updateCategory = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const category = await Category.findOneAndUpdate({ _id: req.params.id, householdId }, req.body, { new: true });
  if (!category) throw new ApiError(404, "Category not found");
  ApiResponse(res, 200, category, "Category updated");
});

export const deleteCategory = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const GroceryItem = (await import("../models/GroceryItem.js")).default;
  const count = await GroceryItem.countDocuments({ householdId, category: req.params.id });
  if (count > 0) throw new ApiError(409, "Cannot delete category with products");
  const category = await Category.findOneAndDelete({ _id: req.params.id, householdId });
  if (!category) throw new ApiError(404, "Category not found");
  ApiResponse(res, 200, null, "Category deleted");
});
