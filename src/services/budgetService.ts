import { Budget } from "../models/Budget";
import {
  getAllBudgets,
  getBudgetById,
  createBudget,
  updateBudget,
  deleteBudget
} from "../repositories/budgetRepository";

export const getBudgets = (): Budget[] => {
  return getAllBudgets();
};

export const getBudget = (id: string): Budget | undefined => {
  return getBudgetById(id);
};

export const addBudget = (budget: Budget): Budget => {
  return createBudget(budget);
};

export const editBudget = (
  id: string,
  updatedBudget: Budget
): Budget | null => {
  return updateBudget(id, updatedBudget);
};

export const removeBudget = (id: string): boolean => {
  return deleteBudget(id);
};