import express from "express";
import { getLowStock, getExpiry, getAll } from "../controllers/alertController.js";
import { requireUser } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/low-stock", requireUser, getLowStock);
router.get("/expiry", requireUser, getExpiry);
router.get("/all", requireUser, getAll);

export default router;
