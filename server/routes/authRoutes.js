import express from "express";
import { register, login, logout, me, changePassword } from "../controllers/authController.js";
import { authLimiter } from "../middleware/rateLimitMiddleware.js";
import { authenticateToken } from "../middleware/authMiddleware.js";
import { validateMiddleware } from "../middleware/validateMiddleware.js";
import { registerSchema, loginSchema, changePasswordSchema } from "../validators/authValidator.js";

const router = express.Router();

router.post("/register", authLimiter, validateMiddleware(registerSchema), register);
router.post("/login", authLimiter, validateMiddleware(loginSchema), login);
router.post("/logout", authenticateToken, logout);
router.get("/me", authenticateToken, me);
router.put("/change-password", authenticateToken, validateMiddleware(changePasswordSchema), changePassword);

export default router;
