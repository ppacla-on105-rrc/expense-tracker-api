import { Request, Response } from "express";
import {
  getExpenses,
  getExpense,
  addExpense,
  editExpense,
  removeExpense,
  getExpensesByUser
} from "../services/expenseService";

export const getAllExpensesController = async (
  req: Request,
  res: Response
): Promise<void> => {
  const expenses = await getExpenses();
  res.status(200).json(expenses);
};

export const getExpenseByIdController = async (
  req: Request,
  res: Response
): Promise<void> => {
  const expense = await getExpense(req.params.id as string);

  if (!expense) {
    res.status(404).json({ message: "Expense not found" });
    return;
  }

  res.status(200).json(expense);
};

export const getExpensesByUserController = async (
  req: Request,
  res: Response
): Promise<void> => {
  const userId = req.params.userId as string;
  const expenses = await getExpensesByUser(userId);

  res.status(200).json(expenses);
};

export const createExpenseController = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { title, amount, date, categoryId, userId } = req.body;

  if (!title || title.trim() === "") {
    res.status(400).json({ message: "Title is required" });
    return;
  }

  if (amount === undefined || amount <= 0) {
    res.status(400).json({ message: "Amount must be greater than 0" });
    return;
  }

  const newExpense = await addExpense({
    title,
    amount,
    date,
    categoryId,
    userId
  });

  res.status(201).json(newExpense);
};

export const updateExpenseController = async (
  req: Request,
  res: Response
): Promise<void> => {
  const expenseId = req.params.id as string;

  const updated = await editExpense(expenseId, req.body);

  if (!updated) {
    res.status(404).json({ message: "Expense not found" });
    return;
  }

  res.status(200).json(updated);
};
export const deleteExpenseController = async (
  req: Request,
  res: Response
): Promise<void> => {
  const deleted = await removeExpense(req.params.id as string);

  if (!deleted) {
    res.status(404).json({ message: "Expense not found" });
    return;
  }

  res.status(200).json({ message: "Expense deleted" });
};