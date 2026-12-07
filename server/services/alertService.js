import GroceryItem from "../models/GroceryItem.js";
import Notification from "../models/Notification.js";

export async function getLowStockAlerts({ householdId }) {
  return GroceryItem.find({ householdId, $expr: { $lte: ["$quantity", "$minStock"] } });
}

export async function getExpiryAlerts({ householdId }) {
  const items = await GroceryItem.find({ householdId, expiryDate: { $exists: true, $ne: null } });
  return items.map((item) => ({
    ...item.toObject(),
    expiryStatus: computeStatus(item.expiryDate),
  }));
}

export async function getAllAlerts({ householdId }) {
  const [lowStock, expiry] = await Promise.all([
    getLowStockAlerts({ householdId }),
    getExpiryAlerts({ householdId }),
  ]);
  return { lowStock, expiry };
}

function computeStatus(expiryDate) {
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

export async function createNotification({ userId, householdId, itemId, type, title, message }) {
  return Notification.create({ userId, householdId, itemId, type, title, message });
}

export async function markNotificationRead({ notificationId, userId }) {
  return Notification.findOneAndUpdate(
    { _id: notificationId, userId },
    { isRead: true },
    { new: true }
  );
}

export async function markAllRead({ userId }) {
  return Notification.updateMany({ userId, isRead: false }, { isRead: true });
}

export async function deleteNotification({ notificationId, userId }) {
  return Notification.findOneAndDelete({ _id: notificationId, userId });
}

export default {
  getLowStockAlerts,
  getExpiryAlerts,
  getAllAlerts,
  createNotification,
  markNotificationRead,
  markAllRead,
  deleteNotification,
};
