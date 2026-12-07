import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    householdId: { type: mongoose.Schema.Types.ObjectId, ref: "Household", required: true },
    itemId: { type: mongoose.Schema.Types.ObjectId, ref: "GroceryItem", default: null },
    amount: { type: Number, required: true, min: 0 },
    quantity: { type: Number, min: 0, default: 0 },
    category: { type: String, required: true, trim: true },
    purchaseDate: { type: Date, required: true, default: Date.now },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

expenseSchema.index({ householdId: 1, purchaseDate: -1 });
expenseSchema.index({ householdId: 1, category: 1 });

export default mongoose.model("Expense", expenseSchema);
