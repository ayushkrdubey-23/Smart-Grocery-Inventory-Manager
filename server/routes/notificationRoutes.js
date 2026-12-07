import express from "express";
import { getNotifications, markRead, markAllRead, deleteNotification } from "../controllers/notificationController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authenticateToken, getNotifications);
router.patch("/:id/read", authenticateToken, markRead);
router.patch("/read-all", authenticateToken, markAllRead);
router.delete("/:id", authenticateToken, deleteNotification);

export default router;
