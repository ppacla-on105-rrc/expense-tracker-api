import { Expense } from "../models/Expense";

let expenses: Expense[] = [];

export const getAllExpenses = (): Expense[] => {
  return expenses;
};

export const getExpenseById = (id: string): Expense | undefined => {
  return expenses.find((expense) => expense.id === id);
};

export const createExpense = (expense: Expense): Expense => {
  const newExpense: Expense = {
    ...expense,
    id: Date.now().toString()
  };

  expenses.push(newExpense);
  return newExpense;
};

export const updateExpense = (
  id: string,
  updatedExpense: Expense
): Expense | null => {
  const index = expenses.findIndex((expense) => expense.id === id);

  if (index === -1) {
    return null;
  }

  expenses[index] = {
    ...updatedExpense,
    id
  };

  return expenses[index];
};

export const deleteExpense = (id: string): boolean => {
  const index = expenses.findIndex((expense) => expense.id === id);

  if (index === -1) {
    return false;
  }

  expenses.splice(index, 1);
  return true;
};

export const getExpensesByUserId = (userId: string): Expense[] => {
  return expenses.filter((expense) => expense.userId === userId);
};