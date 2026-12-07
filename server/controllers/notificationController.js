import notificationService from "../services/notificationService.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getNotifications = asyncHandler(async (req, res) => {
  const notifications = await notificationService.getNotifications({ userId: req.user._id, householdId: req.user.householdId, unreadOnly: req.query.unreadOnly });
  ApiResponse(res, 200, notifications, "Notifications fetched");
});

export const markRead = asyncHandler(async (req, res) => {
  await notificationService.markRead({ notificationId: req.params.id, userId: req.user._id });
  ApiResponse(res, 200, null, "Notification marked read");
});

export const markAllRead = asyncHandler(async (req, res) => {
  await notificationService.markAllRead({ userId: req.user._id });
  ApiResponse(res, 200, null, "All notifications marked read");
});

export const deleteNotification = asyncHandler(async (req, res) => {
  await notificationService.deleteNotification({ notificationId: req.params.id, userId: req.user._id });
  ApiResponse(res, 200, null, "Notification deleted");
});
