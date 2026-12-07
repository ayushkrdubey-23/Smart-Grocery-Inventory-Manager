import express from "express";
import { scanReceipt, confirmReceipt } from "../controllers/receiptController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";
import { handleUploadError } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/scan", authenticateToken, upload.single("receipt"), scanReceipt, handleUploadError);
router.post("/confirm", authenticateToken, confirmReceipt);

export default router;
