import dashboardService from "../services/dashboardService.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getSummary = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const summary = await dashboardService.getSummary({ householdId });
  ApiResponse(res, 200, summary, "Dashboard summary fetched");
});

export const getCharts = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const charts = await dashboardService.getCharts({ householdId });
  ApiResponse(res, 200, charts, "Dashboard charts fetched");
});

export const getRecentActivity = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const activity = await dashboardService.getRecentActivity({ householdId });
  ApiResponse(res, 200, activity, "Recent activity fetched");
});
