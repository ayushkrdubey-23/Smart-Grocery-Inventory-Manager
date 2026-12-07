import mongoose from "mongoose";

const recipeIngredientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    quantity: { type: Number, required: true, min: 0 },
    unit: { type: String, required: true, trim: true },
    category: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const recipeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
    ingredients: [recipeIngredientSchema],
    instructions: { type: String, default: "", trim: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    householdId: { type: mongoose.Schema.Types.ObjectId, ref: "Household", required: true },
  },
  { timestamps: true }
);

recipeSchema.index({ householdId: 1 });
recipeSchema.index({ householdId: 1, name: 1 });

export default mongoose.model("Recipe", recipeSchema);
