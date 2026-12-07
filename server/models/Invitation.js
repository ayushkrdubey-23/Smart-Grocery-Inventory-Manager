import mongoose from "mongoose";
import crypto from "crypto";

const invitationSchema = new mongoose.Schema(
  {
    householdId: { type: mongoose.Schema.Types.ObjectId, ref: "Household", required: true },
    invitedEmail: { type: String, required: true, lowercase: true, trim: true },
    tokenHash: { type: String, required: true },
    role: { type: String, enum: ["owner", "admin", "member"], default: "member" },
    status: { type: String, enum: ["pending", "accepted", "rejected", "expired"], default: "pending" },
    expiresAt: { type: Date, required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

invitationSchema.index({ householdId: 1, status: 1 });
invitationSchema.index({ tokenHash: 1 }, { unique: true });

invitationSchema.statics.generateToken = function () {
  const token = crypto.randomBytes(32).toString("hex");
  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
  return { token, tokenHash };
};

export default mongoose.model("Invitation", invitationSchema);
