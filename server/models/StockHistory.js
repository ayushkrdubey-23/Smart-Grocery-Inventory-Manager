import mongoose from "mongoose";

const stockHistorySchema = new mongoose.Schema(
  {
    itemId: { type: mongoose.Schema.Types.ObjectId, ref: "GroceryItem", required: true },
    householdId: { type: mongoose.Schema.Types.ObjectId, ref: "Household", required: true },
    changeType: {
      type: String,
      enum: ["add", "reduce", "adjust", "consume", "purchase"],
      required: true,
    },
    previousQuantity: { type: Number, required: true },
    newQuantity: { type: Number, required: true },
    changeAmount: { type: Number, required: true },
    reason: { type: String, default: "", trim: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

stockHistorySchema.index({ itemId: 1, createdAt: -1 });
stockHistorySchema.index({ householdId: 1, createdAt: -1 });

export default mongoose.model("StockHistory", stockHistorySchema);
