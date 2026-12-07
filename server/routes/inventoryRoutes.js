import express from "express";
import { updateQuantity, increaseQuantity, decreaseQuantity, getHistory, getSummary } from "../controllers/inventoryController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.patch("/:id/quantity", authenticateToken, updateQuantity);
router.post("/:id/increase", authenticateToken, increaseQuantity);
router.post("/:id/decrease", authenticateToken, decreaseQuantity);
router.get("/:id/history", authenticateToken, getHistory);
router.get("/summary", authenticateToken, getSummary);

export default router;
