import express from "express";
import { getNotifications, markRead, markAllRead, deleteNotification } from "../controllers/notificationController.js";
import { requireUser } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", requireUser, getNotifications);
router.patch("/:id/read", requireUser, markRead);
router.patch("/read-all", requireUser, markAllRead);
router.delete("/:id", requireUser, deleteNotification);

export default router;
