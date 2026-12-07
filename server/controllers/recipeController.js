import recipeService from "../services/recipeService.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getRecipes = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const recipes = await recipeService.getRecipes({ householdId });
  ApiResponse(res, 200, recipes, "Recipes fetched");
});

export const createRecipe = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const recipe = await recipeService.createRecipe({ householdId, createdBy: req.user._id, ...req.body });
  ApiResponse(res, 201, recipe, "Recipe created");
});

export const getRecipe = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const recipe = await recipeService.getRecipeById({ recipeId: req.params.id, householdId });
  ApiResponse(res, 200, recipe, "Recipe fetched");
});

export const updateRecipe = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const recipe = await recipeService.updateRecipe({ recipeId: req.params.id, householdId, updates: req.body });
  ApiResponse(res, 200, recipe, "Recipe updated");
});

export const deleteRecipe = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  await recipeService.deleteRecipe({ recipeId: req.params.id, householdId });
  ApiResponse(res, 200, null, "Recipe deleted");
});

export const generateShoppingListFromRecipe = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const list = await recipeService.generateShoppingListFromRecipe({ recipeId: req.params.id, householdId, createdBy: req.user._id });
  ApiResponse(res, 201, list, "Shopping list generated from recipe");
});
