import GroceryItem from "../models/GroceryItem.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listGrocery = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const { search, category, stockStatus, sort = "createdAt", order = "desc", page = 1, limit = 20 } = req.query;
  const filter = { householdId };
  if (search) filter.name = { $regex: search, $options: "i" };
  if (category) filter.category = category;
  if (stockStatus === "low-stock") filter.$expr = { $lte: ["$quantity", "$minStock"] };
  if (stockStatus === "healthy") filter.$expr = { $gt: ["$quantity", "$minStock"] };

  const sortObj = { [sort]: order === "asc" ? 1 : -1 };
  const skip = (parseInt(page) - 1) * parseInt(limit);

  const [items, total] = await Promise.all([
    GroceryItem.find(filter).sort(sortObj).skip(skip).limit(parseInt(limit)),
    GroceryItem.countDocuments(filter),
  ]);

  ApiResponse(res, 200, { items, total, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(total / parseInt(limit)) }, "Grocery items fetched");
});

export const getGrocery = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const item = await GroceryItem.findOne({ _id: req.params.id, householdId });
  if (!item) throw new ApiError(404, "Grocery item not found");
  ApiResponse(res, 200, item, "Grocery item fetched");
});

export const createGrocery = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const data = { ...req.body, householdId, createdBy: req.user._id };
  const existing = await GroceryItem.findOne({ householdId, name: data.name });
  if (existing) throw new ApiError(409, "Product already exists in this household");
  const item = await GroceryItem.create(data);
  ApiResponse(res, 201, item, "Grocery item created");
});

export const updateGrocery = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const item = await GroceryItem.findOneAndUpdate({ _id: req.params.id, householdId }, req.body, { new: true });
  if (!item) throw new ApiError(404, "Grocery item not found");
  ApiResponse(res, 200, item, "Grocery item updated");
});

export const deleteGrocery = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const item = await GroceryItem.findOneAndDelete({ _id: req.params.id, householdId });
  if (!item) throw new ApiError(404, "Grocery item not found");
  ApiResponse(res, 200, null, "Grocery item deleted");
});
