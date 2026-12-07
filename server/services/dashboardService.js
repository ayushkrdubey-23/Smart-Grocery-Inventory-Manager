import GroceryItem from "../models/GroceryItem.js";
import Expense from "../models/Expense.js";
import ShoppingList from "../models/ShoppingList.js";

export async function getSummary({ householdId }) {
  const [
    totalProducts,
    lowStock,
    expired,
    expiringSoon,
    pendingShopping,
  ] = await Promise.all([
    GroceryItem.countDocuments({ householdId }),
    GroceryItem.countDocuments({ householdId, $expr: { $lte: ["$quantity", "$minStock"] } }),
    GroceryItem.countDocuments({ householdId, expiryDate: { $lt: new Date() } }),
    GroceryItem.countDocuments({
      householdId,
      expiryDate: { $gte: new Date(), $lte: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) },
    }),
    ShoppingList.countDocuments({ householdId, status: "active" }),
  ]);

  const inventoryValue = await GroceryItem.aggregate([
    { $match: { householdId: householdId } },
    { $group: { _id: null, total: { $sum: { $multiply: ["$quantity", "$purchasePrice"] } } } },
  ]);
  const totalInventoryValue = inventoryValue[0]?.total || 0;

  const totalQuantity = await GroceryItem.aggregate([
    { $match: { householdId } },
    { $group: { _id: null, total: { $sum: "$quantity" } } },
  ]);
  const totalAvailableQuantity = totalQuantity[0]?.total || 0;

  const monthlyExpenses = await Expense.aggregate([
    { $match: { householdId, purchaseDate: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } } },
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);

  return {
    totalProducts,
    totalAvailableQuantity,
    totalInventoryValue,
    lowStockCount: lowStock,
    expiringSoonCount: expiringSoon,
    expiredCount: expired,
    shoppingListPendingCount: pendingShopping,
    monthlyExpenses: monthlyExpenses[0]?.total || 0,
  };
}

export async function getCharts({ householdId }) {
  const byCategory = await GroceryItem.aggregate([
    { $match: { householdId } },
    { $group: { _id: "$category", count: { $sum: 1 }, value: { $sum: { $multiply: ["$quantity", "$purchasePrice"] } } } },
    { $sort: { count: -1 } },
  ]);

  const stockStatus = await GroceryItem.aggregate([
    { $match: { householdId } },
    {
      $group: {
        _id: null,
        low: { $sum: { $cond: [{ $lte: ["$quantity", "$minStock"] }, 1, 0] } },
        healthy: { $sum: { $cond: [{ $gt: ["$quantity", "$minStock"] }, 1, 0] } },
      },
    },
  ]);

  return { byCategory, stockStatus: stockStatus[0] || { low: 0, healthy: 0 } };
}

export async function getRecentActivity({ householdId, limit = 10 }) {
  return [];
}

export default {
  getSummary,
  getCharts,
  getRecentActivity,
};
