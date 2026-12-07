import barcodeService from "../services/barcodeService.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const lookupBarcode = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const { barcode } = req.body;
  const result = await barcodeService.lookupBarcode({ barcode, householdId });
  ApiResponse(res, 200, result, "Barcode lookup complete");
});

export const addScannedProduct = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const item = await barcodeService.addScannedProduct({ householdId, createdBy: req.user._id, product: req.body });
  ApiResponse(res, 201, item, "Product added from scan");
});
