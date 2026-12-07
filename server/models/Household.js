import mongoose from "mongoose";

const householdSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    roles: {
      type: Map,
      of: { type: String, enum: ["owner", "admin", "member"] },
      default: {},
    },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

householdSchema.index({ owner: 1 });
householdSchema.index({ members: 1 });

export default mongoose.model("Household", householdSchema);
