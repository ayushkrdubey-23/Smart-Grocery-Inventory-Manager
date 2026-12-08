import express from "express";
import { updateQuantity, increaseQuantity, decreaseQuantity, getHistory, getSummary } from "../controllers/inventoryController.js";
import { requireUser } from "../middleware/authMiddleware.js";

const router = express.Router();

router.patch("/:id/quantity", requireUser, updateQuantity);
router.post("/:id/increase", requireUser, increaseQuantity);
router.post("/:id/decrease", requireUser, decreaseQuantity);
router.get("/:id/history", requireUser, getHistory);
router.get("/summary", requireUser, getSummary);

export default router;
