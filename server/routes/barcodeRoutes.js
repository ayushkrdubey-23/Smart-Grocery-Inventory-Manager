import express from "express";
import { lookupBarcode, addScannedProduct } from "../controllers/barcodeController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/lookup", authenticateToken, lookupBarcode);
router.post("/add", authenticateToken, addScannedProduct);

export default router;
