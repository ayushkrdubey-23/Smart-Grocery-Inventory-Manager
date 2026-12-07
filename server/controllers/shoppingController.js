import shoppingService from "../services/shoppingService.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getLists = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const lists = await shoppingService.getLists({ householdId, status: req.query.status });
  ApiResponse(res, 200, lists, "Shopping lists fetched");
});

export const getList = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const list = await shoppingService.getListById({ listId: req.params.id, householdId });
  ApiResponse(res, 200, list, "Shopping list fetched");
});

export const createList = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const list = await shoppingService.createList({ householdId, createdBy: req.user._id, ...req.body });
  ApiResponse(res, 201, list, "Shopping list created");
});

export const updateList = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const list = await shoppingService.updateList({ listId: req.params.id, householdId, updates: req.body });
  ApiResponse(res, 200, list, "Shopping list updated");
});

export const deleteList = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  await shoppingService.deleteList({ listId: req.params.id, householdId });
  ApiResponse(res, 200, null, "Shopping list deleted");
});

export const generateList = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const list = await shoppingService.generateFromLowStock({ householdId, createdBy: req.user._id });
  ApiResponse(res, 201, list, "Shopping list generated from low stock");
});

export const patchItem = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const { id, itemId } = req.params;
  const list = await shoppingService.toggleItem({ listId: id, householdId, itemId, purchased: req.body.purchased });
  ApiResponse(res, 200, list, "Item updated");
});

export const deleteItem = asyncHandler(async (req, res) => {
  const { householdId } = req.user;
  const { id, itemId } = req.params;
  const list = await shoppingService.removeItem({ listId: id, householdId, itemId });
  ApiResponse(res, 200, list, "Item removed");
});
