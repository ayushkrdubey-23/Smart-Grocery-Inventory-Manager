import express from "express";
import { getSummary, getCharts, getRecentActivity } from "../controllers/dashboardController.js";
import { requireUser } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/summary", requireUser, getSummary);
router.get("/charts", requireUser, getCharts);
router.get("/recent-activity", requireUser, getRecentActivity);

export default router;
