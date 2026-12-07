import express from "express";
import { listGrocery, getGrocery, createGrocery, updateGrocery, deleteGrocery } from "../controllers/groceryController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";
import { validateMiddleware } from "../middleware/validateMiddleware.js";
import { grocerySchema } from "../validators/groceryValidator.js";

const router = express.Router();

router.get("/", authenticateToken, listGrocery);
router.get("/:id", authenticateToken, getGrocery);
router.post("/", authenticateToken, validateMiddleware(grocerySchema), createGrocery);
router.put("/:id", authenticateToken, validateMiddleware(grocerySchema), updateGrocery);
router.delete("/:id", authenticateToken, deleteGrocery);

export default router;
