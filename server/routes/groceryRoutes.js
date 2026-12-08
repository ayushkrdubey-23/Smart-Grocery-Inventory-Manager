import express from "express";
import { listGrocery, getGrocery, createGrocery, updateGrocery, deleteGrocery } from "../controllers/groceryController.js";
import { requireUser } from "../middleware/authMiddleware.js";
import { validateMiddleware } from "../middleware/validateMiddleware.js";
import { grocerySchema } from "../validators/groceryValidator.js";

const router = express.Router();

router.get("/", requireUser, listGrocery);
router.get("/:id", requireUser, getGrocery);
router.post("/", requireUser, validateMiddleware(grocerySchema), createGrocery);
router.put("/:id", requireUser, validateMiddleware(grocerySchema), updateGrocery);
router.delete("/:id", requireUser, deleteGrocery);

export default router;
