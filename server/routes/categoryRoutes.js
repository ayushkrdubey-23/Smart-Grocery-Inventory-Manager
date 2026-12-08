import express from "express";
import { listCategories, createCategory, updateCategory, deleteCategory } from "../controllers/categoryController.js";
import { requireUser } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", requireUser, listCategories);
router.post("/", requireUser, createCategory);
router.put("/:id", requireUser, updateCategory);
router.delete("/:id", requireUser, deleteCategory);

export default router;
