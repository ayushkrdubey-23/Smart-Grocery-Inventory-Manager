import express from "express";
import { lookupBarcode, addScannedProduct } from "../controllers/barcodeController.js";
import { requireUser } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/lookup", requireUser, lookupBarcode);
router.post("/add", requireUser, addScannedProduct);

export default router;
