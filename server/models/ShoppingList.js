import mongoose from "mongoose";

const shoppingListItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, default: "", trim: true },
    quantity: { type: Number, required: true, min: 0, default: 0 },
    unit: { type: String, default: "pieces", trim: true },
    purchased: { type: Boolean, default: false },
    purchasedAt: { type: Date },
    estimatedPrice: { type: Number, min: 0, default: 0 },
    source: {
      type: String,
      enum: ["manual", "low-stock", "recipe", "expiry"],
      default: "manual",
    },
    groceryItemId: { type: mongoose.Schema.Types.ObjectId, ref: "GroceryItem", default: null },
    recipeId: { type: mongoose.Schema.Types.ObjectId, ref: "Recipe", default: null },
  },
  { _id: true, timestamps: false }
);

const shoppingListSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    householdId: { type: mongoose.Schema.Types.ObjectId, ref: "Household", required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [shoppingListItemSchema],
    status: { type: String, enum: ["active", "completed", "archived"], default: "active" },
    estimatedTotal: { type: Number, min: 0, default: 0 },
  },
  { timestamps: true }
);

shoppingListSchema.index({ householdId: 1, status: 1 });
shoppingListSchema.index({ householdId: 1, createdAt: -1 });

export default mongoose.model("ShoppingList", shoppingListSchema);
