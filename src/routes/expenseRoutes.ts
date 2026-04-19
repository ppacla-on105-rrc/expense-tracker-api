import { mockAuth } from "../middleware/mockAuth";
import { Router } from "express";
import {
  getAllExpensesController,
  getExpenseByIdController,
  createExpenseController,
  updateExpenseController,
  deleteExpenseController,
  getExpensesByUserController
} from "../controllers/expenseController";

const router = Router();

/**
 * @swagger
 * /api/v1/expenses:
 *   get:
 *     summary: Get all expenses
 *     responses:
 *       200:
 *         description: A list of expenses
 */
router.get("/", mockAuth, getAllExpensesController);

router.get("/user/:userId", mockAuth, getExpensesByUserController);


/**
 * @swagger
 * /api/v1/expenses/{id}:
 *   get:
 *     summary: Get an expense by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A single expense
 *       404:
 *         description: Expense not found
 */
router.get("/:id", getExpenseByIdController);

/**
 * @swagger
 * /api/v1/expenses:
 *   post:
 *     summary: Create a new expense
 *     responses:
 *       201:
 *         description: Expense created
 */
router.post("/", mockAuth, createExpenseController);

/**
 * @swagger
 * /api/v1/expenses/{id}:
 *   put:
 *     summary: Update an expense
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Expense updated
 *       404:
 *         description: Expense not found
 */
router.put("/:id", updateExpenseController);

/**
 * @swagger
 * /api/v1/expenses/{id}:
 *   delete:
 *     summary: Delete an expense
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Expense deleted
 *       404:
 *         description: Expense not found
 */
router.delete("/:id", deleteExpenseController);

export default router;