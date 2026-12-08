import express from "express";
import { getRecipes, createRecipe, getRecipe, updateRecipe, deleteRecipe, generateShoppingListFromRecipe } from "../controllers/recipeController.js";
import { requireUser } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", requireUser, getRecipes);
router.post("/", requireUser, createRecipe);
router.get("/:id", requireUser, getRecipe);
router.put("/:id", requireUser, updateRecipe);
router.delete("/:id", requireUser, deleteRecipe);
router.post("/:id/generate-shopping-list", requireUser, generateShoppingListFromRecipe);

export default router;
