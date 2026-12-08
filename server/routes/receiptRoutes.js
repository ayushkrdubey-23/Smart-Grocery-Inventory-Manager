import express from "express";
import { scanReceipt, confirmReceipt } from "../controllers/receiptController.js";
import { requireUser } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";
import { handleUploadError } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/scan", requireUser, upload.single("receipt"), scanReceipt, handleUploadError);
router.post("/confirm", requireUser, confirmReceipt);

export default router;
