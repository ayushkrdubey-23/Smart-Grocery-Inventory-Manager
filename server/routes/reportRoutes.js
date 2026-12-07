import express from "express";
import { inventoryReport, expensesReport, expiryReport, shoppingReport } from "../controllers/reportController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/inventory", authenticateToken, inventoryReport);
router.get("/expenses", authenticateToken, expensesReport);
router.get("/expiry", authenticateToken, expiryReport);
router.get("/shopping", authenticateToken, shoppingReport);

export default router;
