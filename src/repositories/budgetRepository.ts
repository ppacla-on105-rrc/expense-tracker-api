import { Budget } from "../models/Budget";

let budgets: Budget[] = [];

export const getAllBudgets = (): Budget[] => {
  return budgets;
};

export const getBudgetById = (id: string): Budget | undefined => {
  return budgets.find((budget) => budget.id === id);
};

export const createBudget = (budget: Budget): Budget => {
  const newBudget: Budget = {
    ...budget,
    id: Date.now().toString()
  };

  budgets.push(newBudget);
  return newBudget;
};

export const updateBudget = (
  id: string,
  updatedBudget: Budget
): Budget | null => {
  const index = budgets.findIndex((budget) => budget.id === id);

  if (index === -1) {
    return null;
  }

  budgets[index] = {
    ...updatedBudget,
    id
  };

  return budgets[index];
};

export const deleteBudget = (id: string): boolean => {
  const index = budgets.findIndex((budget) => budget.id === id);

  if (index === -1) {
    return false;
  }

  budgets.splice(index, 1);
  return true;
};