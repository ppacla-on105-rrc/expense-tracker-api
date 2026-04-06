import { Request, Response } from "express";
import {
  getCategories,
  getCategory,
  addCategory,
  editCategory,
  removeCategory
} from "../services/categoryService";

export const getAllCategoriesController = (
  req: Request,
  res: Response
): void => {
  const categories = getCategories();
  res.status(200).json(categories);
};

export const getCategoryByIdController = (
  req: Request,
  res: Response
): void => {
  const category = getCategory(req.params.id as string);

  if (!category) {
    res.status(404).json({ message: "Category not found" });
    return;
  }

  res.status(200).json(category);
};

export const createCategoryController = (
  req: Request,
  res: Response
): void => {
  const newCategory = addCategory(req.body);
  res.status(201).json(newCategory);
};

export const updateCategoryController = (
  req: Request,
  res: Response
): void => {
  const updated = editCategory(req.params.id as string, req.body);

  if (!updated) {
    res.status(404).json({ message: "Category not found" });
    return;
  }

  res.status(200).json(updated);
};

export const deleteCategoryController = (
  req: Request,
  res: Response
): void => {
  const deleted = removeCategory(req.params.id as string);

  if (!deleted) {
    res.status(404).json({ message: "Category not found" });
    return;
  }

  res.status(200).json({ message: "Category deleted" });
};