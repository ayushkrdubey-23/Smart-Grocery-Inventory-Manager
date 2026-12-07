import express from "express";
import { createHousehold, getHouseholds, getHouseholdById, getMembers, createInvitation, acceptInvitation, removeMember } from "../controllers/householdController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authenticateToken, createHousehold);
router.get("/", authenticateToken, getHouseholds);
router.get("/:id", authenticateToken, getHouseholdById);
router.get("/:id/members", authenticateToken, getMembers);
router.post("/:id/invitations", authenticateToken, createInvitation);
router.post("/invitations/accept", authenticateToken, acceptInvitation);
router.delete("/:id/members/:userId", authenticateToken, removeMember);

export default router;
