import { Request, Response } from "express";
import {
  getExpenses,
  getExpense,
  addExpense,
  editExpense,
  removeExpense,
  getExpensesByUser
} from "../services/expenseService";

export const getAllExpensesController = (req: Request, res: Response): void => {
  const expenses = getExpenses();
  res.status(200).json(expenses);
};

export const getExpenseByIdController = (req: Request, res: Response): void => {
  const expense = getExpense(req.params.id as string);

  if (!expense) {
    res.status(404).json({ message: "Expense not found" });
    return;
  }

  res.status(200).json(expense);
};

export const createExpenseController = (req: Request, res: Response): void => {
  const { title, amount, date, categoryId, userId } = req.body;

  if (!title || title.trim() === "") {
    res.status(400).json({ message: "Title is required" });
    return;
  }

  if (amount === undefined || amount <= 0) {
    res.status(400).json({ message: "Amount must be greater than 0" });
    return;
  }

  const newExpense = addExpense({
    title,
    amount,
    date,
    categoryId,
    userId
  });

  res.status(201).json(newExpense);
};

export const updateExpenseController = (req: Request, res: Response): void => {
  const updated = editExpense(req.params.id as string, req.body);

  if (!updated) {
    res.status(404).json({ message: "Expense not found" });
    return;
  }

  res.status(200).json(updated);
};

export const deleteExpenseController = (req: Request, res: Response): void => {
  const deleted = removeExpense(req.params.id as string);

  if (!deleted) {
    res.status(404).json({ message: "Expense not found" });
    return;
  }

  res.status(200).json({ message: "Expense deleted" });
};

export const getExpensesByUserController = (
  req: Request,
  res: Response
): void => {
  const userId = req.params.userId as string;
  const authenticatedUser = req.headers["authenticated-user"] as string;

  if (userId !== authenticatedUser) {
    res.status(403).json({ message: "Forbidden: you can only access your own expenses" });
    return;
  }

  const expenses = getExpensesByUser(userId);

  res.status(200).json(expenses);
};