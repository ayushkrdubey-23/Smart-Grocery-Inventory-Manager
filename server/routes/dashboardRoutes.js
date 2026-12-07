import express from "express";
import { getSummary, getCharts, getRecentActivity } from "../controllers/dashboardController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/summary", authenticateToken, getSummary);
router.get("/charts", authenticateToken, getCharts);
router.get("/recent-activity", authenticateToken, getRecentActivity);

export default router;
