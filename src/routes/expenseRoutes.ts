import { Router } from "express";
import {
  getAllExpensesController,
  getExpenseByIdController,
  createExpenseController,
  updateExpenseController,
  deleteExpenseController,
  getExpensesByUserController
} from "../controllers/expenseController";
import { mockAuth } from "../middleware/mockAuth";

const router = Router();

/**
 * @swagger
 * /api/v1/expenses:
 *   get:
 *     summary: Get all expenses
 *     parameters:
 *       - in: header
 *         name: user-id
 *         required: true
 *         schema:
 *           type: string
 *         description: Authenticated user id
 *     responses:
 *       200:
 *         description: A list of expenses
 *       401:
 *         description: Unauthorized
 */
router.get("/", mockAuth, getAllExpensesController);

/**
 * @swagger
 * /api/v1/expenses/user/{userId}:
 *   get:
 *     summary: Get expenses by user id
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *       - in: header
 *         name: user-id
 *         required: true
 *         schema:
 *           type: string
 *         description: Authenticated user id
 *     responses:
 *       200:
 *         description: Expenses for a specific user
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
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
 *     parameters:
 *       - in: header
 *         name: user-id
 *         required: true
 *         schema:
 *           type: string
 *         description: Authenticated user id
 *     responses:
 *       201:
 *         description: Expense created
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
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