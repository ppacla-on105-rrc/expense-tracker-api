import { Category } from "../models/Category";
import {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
} from "../repositories/categoryRepository";

export const getCategories = (): Category[] => {
  return getAllCategories();
};

export const getCategory = (id: string): Category | undefined => {
  return getCategoryById(id);
};

export const addCategory = (category: Category): Category => {
  return createCategory(category);
};

export const editCategory = (
  id: string,
  updatedCategory: Category
): Category | null => {
  return updateCategory(id, updatedCategory);
};

export const removeCategory = (id: string): boolean => {
  return deleteCategory(id);
};