import alertService from "../services/alertService.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getLowStock = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const alerts = await alertService.getLowStockAlerts({ householdId });
  ApiResponse(res, 200, alerts, "Low stock alerts fetched");
});

export const getExpiry = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const alerts = await alertService.getExpiryAlerts({ householdId });
  ApiResponse(res, 200, alerts, "Expiry alerts fetched");
});

export const getAll = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const alerts = await alertService.getAllAlerts({ householdId });
  ApiResponse(res, 200, alerts, "All alerts fetched");
});
