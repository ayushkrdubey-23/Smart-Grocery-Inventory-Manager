import express from "express";
import { getLists, getList, createList, updateList, deleteList, generateList, patchItem, deleteItem } from "../controllers/shoppingController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";
import { validateMiddleware } from "../middleware/validateMiddleware.js";
import { shoppingListSchema, itemIdParamSchema } from "../validators/shoppingValidator.js";

const router = express.Router();

router.get("/", authenticateToken, getLists);
router.get("/:id", authenticateToken, getList);
router.post("/", authenticateToken, validateMiddleware(shoppingListSchema), createList);
router.put("/:id", authenticateToken, updateList);
router.delete("/:id", authenticateToken, deleteList);
router.post("/generate", authenticateToken, generateList);
router.patch("/:id/items/:itemId", authenticateToken, validateMiddleware(itemIdParamSchema), patchItem);
router.delete("/:id/items/:itemId", authenticateToken, validateMiddleware(itemIdParamSchema), deleteItem);

export default router;
