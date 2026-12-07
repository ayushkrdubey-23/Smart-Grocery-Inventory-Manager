import receiptService from "../services/receiptOCRService.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const scanReceipt = asyncHandler(async (req, res) => {
  if (!req.file) throw new Error("No file uploaded");
  const saved = await receiptService.saveReceiptFile(req.file);
  const fs = await import("fs");
  const text = await fs.promises.readFile(saved.path, "utf8");
  const parsed = receiptService.parseReceiptText(text || "");
  const verified = receiptService.verifyExtraction(parsed.products);
  ApiResponse(res, 200, { file: saved, products: verified, rawText: parsed.rawText }, "Receipt scanned. Please verify before saving.");
});

export const confirmReceipt = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const { products } = req.body;
  const GroceryItem = (await import("../models/GroceryItem.js")).default;
  const created = [];
  for (const p of products) {
    if (!p.verified) continue;
    const item = await GroceryItem.create({ name: p.name, category: p.category || "Other", quantity: p.quantity || 1, unit: p.unit || "pieces", purchasePrice: p.price || 0, householdId, createdBy: req.user._id });
    created.push(item);
  }
  ApiResponse(res, 201, created, "Verified receipt items saved");
});
