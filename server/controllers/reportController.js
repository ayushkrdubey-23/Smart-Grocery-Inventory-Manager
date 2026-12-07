import GroceryItem from "../models/GroceryItem.js";
import Expense from "../models/Expense.js";
import ShoppingList from "../models/ShoppingList.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const inventoryReport = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const items = await GroceryItem.find({ householdId });
  ApiResponse(res, 200, items, "Inventory report fetched");
});

export const expensesReport = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const expenses = await Expense.find({ householdId }).sort({ purchaseDate: -1 });
  ApiResponse(res, 200, expenses, "Expense report fetched");
});

export const expiryReport = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const items = await GroceryItem.find({ householdId, expiryDate: { $exists: true } });
  ApiResponse(res, 200, items, "Expiry report fetched");
});

export const shoppingReport = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const lists = await ShoppingList.find({ householdId }).sort({ createdAt: -1 });
  ApiResponse(res, 200, lists, "Shopping report fetched");
});
