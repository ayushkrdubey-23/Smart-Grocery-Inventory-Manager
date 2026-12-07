import express from "express";
import { getLowStock, getExpiry, getAll } from "../controllers/alertController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/low-stock", authenticateToken, getLowStock);
router.get("/expiry", authenticateToken, getExpiry);
router.get("/all", authenticateToken, getAll);

export default router;
