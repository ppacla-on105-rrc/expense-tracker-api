import { Request, Response } from "express";
import { getExpenses } from "../services/expenseService";

export const getAllExpensesAdminController = async (
  req: Request,
  res: Response
): Promise<void> => {
  const expenses = await getExpenses();
  res.status(200).json(expenses);
};