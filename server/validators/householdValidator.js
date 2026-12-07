import { z } from "zod";

export const householdSchema = z.object({
  name: z.string().min(2, "Household name must be at least 2 characters"),
});

export const inviteSchema = z.object({
  invitedEmail: z.string().email("Invalid email"),
  role: z.enum(["owner", "admin", "member"]).default("member"),
});

export const acceptInviteSchema = z.object({
  token: z.string().min(1, "Token required"),
});
