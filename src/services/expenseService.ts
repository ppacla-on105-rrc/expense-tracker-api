import { Expense } from "../models/Expense";
import {
  getAllExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
  getExpensesByUserId
} from "../repositories/expenseRepository";

export const getExpenses = async (): Promise<Expense[]> => {
  return getAllExpenses();
};

export const getExpense = async (id: string): Promise<Expense | null> => {
  return getExpenseById(id);
};

export const getExpensesByUser = async (
  userId: string
): Promise<Expense[]> => {
  return getExpensesByUserId(userId);
};

export const addExpense = async (expense: Expense): Promise<Expense> => {
  return createExpense(expense);
};

export const editExpense = async (
  id: string,
  updatedExpense: Partial<Expense>
): Promise<Expense | null> => {
  return updateExpense(id, updatedExpense);
};

export const removeExpense = async (id: string): Promise<boolean> => {
  return deleteExpense(id);
};