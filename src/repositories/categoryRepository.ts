import { Category } from "../models/Category";

let categories: Category[] = [];

export const getAllCategories = (): Category[] => {
  return categories;
};

export const getCategoryById = (id: string): Category | undefined => {
  return categories.find((category) => category.id === id);
};

export const createCategory = (category: Category): Category => {
  const newCategory: Category = {
    ...category,
    id: Date.now().toString()
  };

  categories.push(newCategory);
  return newCategory;
};

export const updateCategory = (
  id: string,
  updatedCategory: Category
): Category | null => {
  const index = categories.findIndex((category) => category.id === id);

  if (index === -1) {
    return null;
  }

  categories[index] = {
    ...updatedCategory,
    id
  };

  return categories[index];
};

export const deleteCategory = (id: string): boolean => {
  const index = categories.findIndex((category) => category.id === id);

  if (index === -1) {
    return false;
  }

  categories.splice(index, 1);
  return true;
};