import express from "express";
import { inventoryReport, expensesReport, expiryReport, shoppingReport } from "../controllers/reportController.js";
import { requireUser } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/inventory", requireUser, inventoryReport);
router.get("/expenses", requireUser, expensesReport);
router.get("/expiry", requireUser, expiryReport);
router.get("/shopping", requireUser, shoppingReport);

export default router;
