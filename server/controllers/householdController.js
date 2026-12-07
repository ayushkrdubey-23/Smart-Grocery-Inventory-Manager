import householdService from "../services/householdService.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createHousehold = asyncHandler(async (req, res) => {
  const { name } = req.body;
  const household = await householdService.createHousehold({ name, ownerId: req.user._id });
  ApiResponse(res, 201, household, "Household created");
});

export const getHouseholds = asyncHandler(async (req, res) => {
  const householdId = req.user.householdId;
  if (!householdId) return ApiResponse(res, 200, [], "No household");
  const household = await householdService.getHousehold({ householdId, userId: req.user._id });
  ApiResponse(res, 200, [household], "Households fetched");
});

export const getHouseholdById = asyncHandler(async (req, res) => {
  const household = await householdService.getHousehold({ householdId: req.params.id, userId: req.user._id });
  ApiResponse(res, 200, household, "Household fetched");
});

export const getMembers = asyncHandler(async (req, res) => {
  const members = await householdService.getMembers({ householdId: req.params.id });
  ApiResponse(res, 200, members, "Members fetched");
});

export const createInvitation = asyncHandler(async (req, res) => {
  const { invitedEmail, role } = req.body;
  const { invitation, token } = await householdService.createInvitation({ householdId: req.params.id, invitedEmail, role, createdBy: req.user._id });
  ApiResponse(res, 201, { invitation, token }, "Invitation created");
});

export const acceptInvitation = asyncHandler(async (req, res) => {
  const { token } = req.body;
  const household = await householdService.acceptInvitation({ token, userId: req.user._id });
  ApiResponse(res, 200, household, "Invitation accepted");
});

export const removeMember = asyncHandler(async (req, res) => {
  const household = await householdService.removeMember({ householdId: req.params.id, userId: req.params.userId, actorId: req.user._id });
  ApiResponse(res, 200, household, "Member removed");
});
