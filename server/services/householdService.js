import Household from "../models/Household.js";
import User from "../models/User.js";
import Invitation from "../models/Invitation.js";
import { ApiError } from "../utils/ApiError.js";

export async function createHousehold({ name, ownerId }) {
  const household = await Household.create({ name, owner: ownerId, members: [ownerId], roles: new Map([[String(ownerId), "owner"]]) });
  await User.findByIdAndUpdate(ownerId, { householdId: household._id, role: "owner" });
  return household;
}

export async function getHousehold({ householdId, userId }) {
  const household = await Household.findById(householdId);
  if (!household) throw new ApiError(404, "Household not found");
  return household;
}

export async function getMembers({ householdId }) {
  const household = await Household.findById(householdId);
  if (!household) throw new ApiError(404, "Household not found");
  const members = await User.find({ _id: { $in: household.members } }).select("-password");
  return members.map((m) => ({
    ...m.toObject(),
    role: household.roles.get(String(m._id)) || "member",
  }));
}

export async function createInvitation({ householdId, invitedEmail, role, createdBy }) {
  const existing = await Invitation.findOne({ householdId, invitedEmail, status: "pending" });
  if (existing) throw new ApiError(409, "Pending invitation already exists");
  const { token, tokenHash } = Invitation.generateToken();
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  const invitation = await Invitation.create({ householdId, invitedEmail, tokenHash, role, expiresAt, createdBy });
  return { invitation, token };
}

export async function acceptInvitation({ token, userId }) {
  const crypto = await import("crypto");
  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
  const invitation = await Invitation.findOne({ tokenHash, status: "pending" });
  if (!invitation) throw new ApiError(404, "Invalid or expired invitation");
  if (invitation.expiresAt < new Date()) {
    invitation.status = "expired";
    await invitation.save();
    throw new ApiError(410, "Invitation expired");
  }
  const household = await Household.findById(invitation.householdId);
  if (!household) throw new ApiError(404, "Household not found");
  if (!household.members.includes(userId)) {
    household.members.push(userId);
    household.roles.set(String(userId), invitation.role);
    await household.save();
  }
  await User.findByIdAndUpdate(userId, { householdId: household._id, role: invitation.role });
  invitation.status = "accepted";
  await invitation.save();
  return household;
}

export async function removeMember({ householdId, userId, actorId }) {
  const household = await Household.findById(householdId);
  if (!household) throw new ApiError(404, "Household not found");
  if (String(household.owner) !== String(actorId)) {
    throw new ApiError(403, "Only owner can remove members");
  }
  household.members = household.members.filter((m) => String(m) !== String(userId));
  household.roles.delete(String(userId));
  await household.save();
  await User.findByIdAndUpdate(userId, { householdId: null, role: "member" });
  return household;
}

export default {
  createHousehold,
  getHousehold,
  getMembers,
  createInvitation,
  acceptInvitation,
  removeMember,
};
