import { Router } from "express";
import {
  getAllExpensesController,
  getExpenseByIdController,
  createExpenseController,
  updateExpenseController,
  deleteExpenseController
} from "../controllers/expenseController";

const router = Router();

router.get("/", getAllExpensesController);
router.get("/:id", getExpenseByIdController);
router.post("/", createExpenseController);
router.put("/:id", updateExpenseController);
router.delete("/:id", deleteExpenseController);

export default router;