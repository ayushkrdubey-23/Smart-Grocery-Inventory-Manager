import inventoryService from "../services/inventoryService.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const updateQuantity = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const { id } = req.params;
  const { quantity, reason } = req.body;
  const item = await inventoryService.adjustStock({ itemId: id, householdId, newQuantity: quantity, reason, updatedBy: req.user._id });
  ApiResponse(res, 200, item, "Quantity updated");
});

export const increaseQuantity = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const { id } = req.params;
  const { quantity = 1, reason } = req.body;
  const item = await inventoryService.addStock({ itemId: id, householdId, quantity, reason, updatedBy: req.user._id });
  ApiResponse(res, 200, item, "Stock increased");
});

export const decreaseQuantity = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const { id } = req.params;
  const { quantity = 1, reason } = req.body;
  const item = await inventoryService.reduceStock({ itemId: id, householdId, quantity, reason, updatedBy: req.user._id });
  ApiResponse(res, 200, item, "Stock decreased");
});

export const getHistory = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const { id } = req.params;
  const history = await inventoryService.getHistory({ itemId: id, householdId });
  ApiResponse(res, 200, history, "Stock history fetched");
});

export const getSummary = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const lowStock = await inventoryService.getLowStock({ householdId });
  const expiry = await inventoryService.getExpiryStatus({ householdId });
  ApiResponse(res, 200, { lowStock, expiry }, "Inventory summary fetched");
});
