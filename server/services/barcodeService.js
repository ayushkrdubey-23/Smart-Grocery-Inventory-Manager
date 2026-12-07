import GroceryItem from "../models/GroceryItem.js";
import { ApiError } from "../utils/ApiError.js";

export async function lookupBarcode({ barcode, householdId }) {
  const item = await GroceryItem.findOne({ barcode, householdId });
  if (item) return { source: "inventory", item };
  return { source: "manual", barcode, message: "No match found. Enter product manually." };
}

export async function addScannedProduct({ householdId, createdBy, product }) {
  const item = await GroceryItem.create({ ...product, householdId, createdBy });
  return item;
}

export default {
  lookupBarcode,
  addScannedProduct,
};
