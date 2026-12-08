import express from "express";
import { getLists, getList, createList, updateList, deleteList, generateList, patchItem, deleteItem } from "../controllers/shoppingController.js";
import { requireUser } from "../middleware/authMiddleware.js";
import { validateMiddleware } from "../middleware/validateMiddleware.js";
import { shoppingListSchema, itemIdParamSchema } from "../validators/shoppingValidator.js";

const router = express.Router();

router.get("/", requireUser, getLists);
router.get("/:id", requireUser, getList);
router.post("/", requireUser, validateMiddleware(shoppingListSchema), createList);
router.put("/:id", requireUser, updateList);
router.delete("/:id", requireUser, deleteList);
router.post("/generate", requireUser, generateList);
router.patch("/:id/items/:itemId", requireUser, validateMiddleware(itemIdParamSchema), patchItem);
router.delete("/:id/items/:itemId", requireUser, validateMiddleware(itemIdParamSchema), deleteItem);

export default router;
