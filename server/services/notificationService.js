import Notification from "../models/Notification.js";

export async function getNotifications({ userId, householdId, unreadOnly }) {
  const filter = { userId };
  if (householdId) filter.householdId = householdId;
  if (unreadOnly) filter.isRead = false;
  return Notification.find(filter).sort({ createdAt: -1 });
}

export async function getUnreadCount({ userId }) {
  return Notification.countDocuments({ userId, isRead: false });
}

export async function markRead({ notificationId, userId }) {
  return Notification.findOneAndUpdate({ _id: notificationId, userId }, { isRead: true }, { new: true });
}

export async function markAllRead({ userId }) {
  return Notification.updateMany({ userId, isRead: false }, { isRead: true });
}

export async function removeNotification({ notificationId, userId }) {
  return Notification.findOneAndDelete({ _id: notificationId, userId });
}

export async function createNotification({ userId, householdId, itemId, type, title, message }) {
  return Notification.create({ userId, householdId, itemId, type, title, message });
}

export async function createLowStockNotifications({ householdId, items }) {
  const notifications = items.map((item) => ({
    userId: item.createdBy,
    householdId,
    itemId: item._id,
    type: "low-stock",
    title: "Low stock alert",
    message: `${item.name} is below minimum stock (${item.quantity} < ${item.minStock})`,
  }));
  if (notifications.length) await Notification.insertMany(notifications);
  return notifications;
}

export default {
  getNotifications,
  getUnreadCount,
  markRead,
  markAllRead,
  removeNotification,
  createNotification,
  createLowStockNotifications,
};
