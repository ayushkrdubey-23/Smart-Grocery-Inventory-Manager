import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
    householdId: { type: mongoose.Schema.Types.ObjectId, ref: "Household", required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

categorySchema.index({ householdId: 1, name: 1 }, { unique: true });

export default mongoose.model("Category", categorySchema);
