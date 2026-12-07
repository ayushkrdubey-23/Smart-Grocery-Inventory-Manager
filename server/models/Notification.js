import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    householdId: { type: mongoose.Schema.Types.ObjectId, ref: "Household", default: null },
    itemId: { type: mongoose.Schema.Types.ObjectId, ref: "GroceryItem", default: null },
    type: {
      type: String,
      enum: ["low-stock", "expiry", "shopping-list", "household", "system"],
      required: true,
    },
    title: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);

notificationSchema.index({ userId: 1, isRead: 1 });
notificationSchema.index({ householdId: 1, createdAt: -1 });

export default mongoose.model("Notification", notificationSchema);
