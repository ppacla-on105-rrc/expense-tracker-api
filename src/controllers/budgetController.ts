import { Request, Response } from "express";
import {
  getBudgets,
  getBudget,
  addBudget,
  editBudget,
  removeBudget
} from "../services/budgetService";

export const getAllBudgetsController = (req: Request, res: Response): void => {
  const budgets = getBudgets();
  res.status(200).json(budgets);
};

export const getBudgetByIdController = (req: Request, res: Response): void => {
  const budget = getBudget(req.params.id as string);

  if (!budget) {
    res.status(404).json({ message: "Budget not found" });
    return;
  }

  res.status(200).json(budget);
};

export const createBudgetController = (req: Request, res: Response): void => {
  const newBudget = addBudget(req.body);
  res.status(201).json(newBudget);
};

export const updateBudgetController = (req: Request, res: Response): void => {
  const updated = editBudget(req.params.id as string, req.body);

  if (!updated) {
    res.status(404).json({ message: "Budget not found" });
    return;
  }

  res.status(200).json(updated);
};

export const deleteBudgetController = (req: Request, res: Response): void => {
  const deleted = removeBudget(req.params.id as string);

  if (!deleted) {
    res.status(404).json({ message: "Budget not found" });
    return;
  }

  res.status(200).json({ message: "Budget deleted" });
};