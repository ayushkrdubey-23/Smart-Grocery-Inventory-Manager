import mongoose from "mongoose";

const groceryItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
    category: { type: String, required: true, trim: true },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category", default: null },
    quantity: { type: Number, required: true, min: 0, default: 0 },
    unit: { type: String, required: true, trim: true, default: "pieces" },
    minStock: { type: Number, required: true, min: 0, default: 0 },
    targetStock: { type: Number, min: 0, default: 0 },
    purchasePrice: { type: Number, min: 0, default: 0 },
    expiryDate: { type: Date },
    barcode: { type: String, trim: true },
    image: { type: String, default: "" },
    storageLocation: { type: String, default: "", trim: true },
    householdId: { type: mongoose.Schema.Types.ObjectId, ref: "Household", required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

groceryItemSchema.index({ householdId: 1, name: 1 });
groceryItemSchema.index({ householdId: 1, expiryDate: 1 });
groceryItemSchema.index({ barcode: 1 }, { unique: true, partialFilterExpression: { barcode: { $exists: true, $ne: "" } } });
groceryItemSchema.index({ householdId: 1, category: 1 });

export default mongoose.model("GroceryItem", groceryItemSchema);
