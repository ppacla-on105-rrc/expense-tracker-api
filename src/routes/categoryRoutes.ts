import { Router } from "express";
import {
  getAllCategoriesController,
  getCategoryByIdController,
  createCategoryController,
  updateCategoryController,
  deleteCategoryController
} from "../controllers/categoryController";

const router = Router();

router.get("/", getAllCategoriesController);
router.get("/:id", getCategoryByIdController);
router.post("/", createCategoryController);
router.put("/:id", updateCategoryController);
router.delete("/:id", deleteCategoryController);

export default router;