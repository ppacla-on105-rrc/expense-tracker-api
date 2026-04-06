import { Expense } from "../models/Expense";
import {
  getAllExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense
} from "../repositories/expenseRepository";

export const getExpenses = (): Expense[] => {
  return getAllExpenses();
};

export const getExpense = (id: string): Expense | undefined => {
  return getExpenseById(id);
};

export const addExpense = (expense: Expense): Expense => {
  return createExpense(expense);
};

export const editExpense = (
  id: string,
  updatedExpense: Expense
): Expense | null => {
  return updateExpense(id, updatedExpense);
};

export const removeExpense = (id: string): boolean => {
  return deleteExpense(id);
};