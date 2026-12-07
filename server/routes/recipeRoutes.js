import express from "express";
import { getRecipes, createRecipe, getRecipe, updateRecipe, deleteRecipe, generateShoppingListFromRecipe } from "../controllers/recipeController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authenticateToken, getRecipes);
router.post("/", authenticateToken, createRecipe);
router.get("/:id", authenticateToken, getRecipe);
router.put("/:id", authenticateToken, updateRecipe);
router.delete("/:id", authenticateToken, deleteRecipe);
router.post("/:id/generate-shopping-list", authenticateToken, generateShoppingListFromRecipe);

export default router;
