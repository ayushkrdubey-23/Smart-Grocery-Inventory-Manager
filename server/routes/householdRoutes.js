import express from "express";
import { createHousehold, getHouseholds, getHouseholdById, getMembers, createInvitation, acceptInvitation, removeMember } from "../controllers/householdController.js";
import { requireUser } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", requireUser, createHousehold);
router.get("/", requireUser, getHouseholds);
router.get("/:id", requireUser, getHouseholdById);
router.get("/:id/members", requireUser, getMembers);
router.post("/:id/invitations", requireUser, createInvitation);
router.post("/invitations/accept", requireUser, acceptInvitation);
router.delete("/:id/members/:userId", requireUser, removeMember);

export default router;
