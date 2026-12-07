import ShoppingList from "../models/ShoppingList.js";
import GroceryItem from "../models/GroceryItem.js";
import { ApiError } from "../utils/ApiError.js";

export async function createList({ householdId, createdBy, name, items = [] }) {
  const estimatedTotal = items.reduce((sum, item) => sum + (item.estimatedPrice || 0) * (item.quantity || 0), 0);
  const list = await ShoppingList.create({ householdId, createdBy, name, items, estimatedTotal });
  return list;
}

export async function getLists({ householdId, status }) {
  const filter = { householdId };
  if (status) filter.status = status;
  return ShoppingList.find(filter).sort({ createdAt: -1 });
}

export async function getListById({ listId, householdId }) {
  const list = await ShoppingList.findOne({ _id: listId, householdId });
  if (!list) throw new ApiError(404, "Shopping list not found");
  return list;
}

export async function updateList({ listId, householdId, updates }) {
  const list = await ShoppingList.findOneAndUpdate({ _id: listId, householdId }, updates, { new: true });
  if (!list) throw new ApiError(404, "Shopping list not found");
  return list;
}

export async function deleteList({ listId, householdId }) {
  const list = await ShoppingList.findOneAndDelete({ _id: listId, householdId });
  if (!list) throw new ApiError(404, "Shopping list not found");
  return list;
}

export async function toggleItem({ listId, householdId, itemId, purchased }) {
  const list = await ShoppingList.findOne({ _id: listId, householdId });
  if (!list) throw new ApiError(404, "Shopping list not found");
  const item = list.items.id(itemId);
  if (!item) throw new ApiError(404, "Item not found");
  item.purchased = purchased;
  item.purchasedAt = purchased ? new Date() : undefined;
  await list.save();
  return list;
}

export async function removeItem({ listId, householdId, itemId }) {
  const list = await ShoppingList.findOne({ _id: listId, householdId });
  if (!list) throw new ApiError(404, "Shopping list not found");
  list.items.pull(itemId);
  await list.save();
  return list;
}

export async function generateFromLowStock({ householdId, createdBy }) {
  const items = await GroceryItem.find({
    householdId,
    $expr: { $lte: ["$quantity", "$minStock"] },
  });
  const listItems = items.map((item) => ({
    name: item.name,
    category: item.category,
    quantity: Math.max(0, (item.targetStock || item.minStock * 2) - item.quantity),
    unit: item.unit,
    source: "low-stock",
    groceryItemId: item._id,
    estimatedPrice: item.purchasePrice || 0,
  }));
  const name = "Smart Restock - " + new Date().toLocaleDateString();
  return createList({ householdId, createdBy, name, items: listItems });
}

export default {
  createList,
  getLists,
  getListById,
  updateList,
  deleteList,
  toggleItem,
  removeItem,
  generateFromLowStock,
};
