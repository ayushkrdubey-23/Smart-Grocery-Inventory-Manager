import Recipe from "../models/Recipe.js";
import GroceryItem from "../models/GroceryItem.js";
import ShoppingList from "../models/ShoppingList.js";
import { ApiError } from "../utils/ApiError.js";

export async function createRecipe({ householdId, createdBy, name, description, ingredients, instructions }) {
  const recipe = await Recipe.create({ householdId, createdBy, name, description, ingredients, instructions });
  return recipe;
}

export async function getRecipes({ householdId }) {
  return Recipe.find({ householdId }).sort({ createdAt: -1 });
}

export async function getRecipeById({ recipeId, householdId }) {
  const recipe = await Recipe.findOne({ _id: recipeId, householdId });
  if (!recipe) throw new ApiError(404, "Recipe not found");
  return recipe;
}

export async function updateRecipe({ recipeId, householdId, updates }) {
  const recipe = await Recipe.findOneAndUpdate({ _id: recipeId, householdId }, updates, { new: true });
  if (!recipe) throw new ApiError(404, "Recipe not found");
  return recipe;
}

export async function deleteRecipe({ recipeId, householdId }) {
  const recipe = await Recipe.findOneAndDelete({ _id: recipeId, householdId });
  if (!recipe) throw new ApiError(404, "Recipe not found");
  return recipe;
}

export async function generateShoppingListFromRecipe({ recipeId, householdId, createdBy }) {
  const recipe = await getRecipeById({ recipeId, householdId });
  const missing = [];
  for (const ing of recipe.ingredients) {
    const item = await GroceryItem.findOne({ householdId, name: { $regex: new RegExp(ing.name, "i") } });
    const available = item ? item.quantity : 0;
    if (available < ing.quantity) {
      missing.push({
        name: ing.name,
        category: ing.category,
        quantity: ing.quantity - available,
        unit: ing.unit,
        source: "recipe",
        recipeId: recipe._id,
        estimatedPrice: 0,
      });
    }
  }
  const name = "Recipe: " + recipe.name;
  const ShoppingList = (await import("../models/ShoppingList.js")).default;
  const list = await ShoppingList.create({ householdId, createdBy, name, items: missing, estimatedTotal: 0 });
  return list;
}

export default {
  createRecipe,
  getRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
  generateShoppingListFromRecipe,
};
