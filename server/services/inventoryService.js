import GroceryItem from "../models/GroceryItem.js";
import StockHistory from "../models/StockHistory.js";
import { ApiError } from "../utils/ApiError.js";
import { isValidUnit } from "../utils/unitHelpers.js";

export async function addStock({ itemId, householdId, quantity, reason, updatedBy }) {
  const item = await GroceryItem.findById(itemId);
  if (!item) throw new ApiError(404, "Grocery item not found");
  if (String(item.householdId) !== String(householdId)) throw new ApiError(403, "Access denied");

  const previous = item.quantity;
  const next = previous + quantity;
  item.quantity = next;
  item.updatedBy = updatedBy;
  await item.save();

  await StockHistory.create({
    itemId,
    householdId,
    changeType: "add",
    previousQuantity: previous,
    newQuantity: next,
    changeAmount: quantity,
    reason: reason || "Stock added",
    updatedBy,
  });

  return item;
}

export async function reduceStock({ itemId, householdId, quantity, reason, updatedBy }) {
  const item = await GroceryItem.findById(itemId);
  if (!item) throw new ApiError(404, "Grocery item not found");
  if (String(item.householdId) !== String(householdId)) throw new ApiError(403, "Access denied");

  const next = item.quantity - quantity;
  if (next < 0) throw new ApiError(400, "Quantity cannot become negative");

  const previous = item.quantity;
  item.quantity = next;
  item.updatedBy = updatedBy;
  await item.save();

  await StockHistory.create({
    itemId,
    householdId,
    changeType: "reduce",
    previousQuantity: previous,
    newQuantity: next,
    changeAmount: -quantity,
    reason: reason || "Stock reduced",
    updatedBy,
  });

  return item;
}

export async function adjustStock({ itemId, householdId, newQuantity, reason, updatedBy }) {
  const item = await GroceryItem.findById(itemId);
  if (!item) throw new ApiError(404, "Grocery item not found");
  if (String(item.householdId) !== String(householdId)) throw new ApiError(403, "Access denied");
  if (newQuantity < 0) throw new ApiError(400, "Quantity cannot be negative");

  const previous = item.quantity;
  item.quantity = newQuantity;
  item.updatedBy = updatedBy;
  await item.save();

  await StockHistory.create({
    itemId,
    householdId,
    changeType: "adjust",
    previousQuantity: previous,
    newQuantity,
    changeAmount: newQuantity - previous,
    reason: reason || "Stock adjusted",
    updatedBy,
  });

  return item;
}

export async function getHistory({ itemId, householdId, limit = 50 }) {
  const item = await GroceryItem.findById(itemId);
  if (!item) throw new ApiError(404, "Grocery item not found");
  if (String(item.householdId) !== String(householdId)) throw new ApiError(403, "Access denied");

  return StockHistory.find({ itemId, householdId })
    .sort({ createdAt: -1 })
    .limit(limit);
}

export async function getLowStock({ householdId }) {
  return GroceryItem.find({ householdId, $expr: { $lte: ["$quantity", "$minStock"] } });
}

export async function getExpiryStatus({ householdId }) {
  const items = await GroceryItem.find({ householdId, expiryDate: { $exists: true, $ne: null } });
  return items.map((item) => {
    const status = getExpiryStatusForItem(item.expiryDate);
    return { ...item.toObject ? item.toObject() : item, expiryStatus: status };
  });
}

function getExpiryStatusForItem(expiryDate) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const expiry = new Date(expiryDate);
  expiry.setHours(0, 0, 0, 0);

  if (expiry < now) return "expired";
  if (expiry.getTime() === now.getTime()) return "expires-today";
  const days = Math.ceil((expiry - now) / (1000 * 60 * 60 * 24));
  if (days <= 3) return "expires-within-3-days";
  if (days <= 7) return "expires-within-7-days";
  if (days <= 30) return "expires-within-30-days";
  return "safe";
}

export default {
  addStock,
  reduceStock,
  adjustStock,
  getHistory,
  getLowStock,
  getExpiryStatus,
};
