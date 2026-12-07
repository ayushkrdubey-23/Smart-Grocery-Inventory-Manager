import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    avatar: { type: String, default: "" },
    householdId: { type: mongoose.Schema.Types.ObjectId, ref: "Household", default: null },
    role: { type: String, enum: ["owner", "admin", "member"], default: "member" },
    preferences: {
      currency: { type: String, default: "USD" },
      dateFormat: { type: String, default: "MM/DD/YYYY" },
      theme: { type: String, enum: ["light", "dark"], default: "light" },
      notifications: {
        lowStock: { type: Boolean, default: true },
        expiry: { type: Boolean, default: true },
        shoppingList: { type: Boolean, default: true },
        household: { type: Boolean, default: true },
      },
    },
  },
  { timestamps: true }
);

userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ householdId: 1 });

export default mongoose.model("User", userSchema);
