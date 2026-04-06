import { Router } from "express";
import {
  getAllBudgetsController,
  getBudgetByIdController,
  createBudgetController,
  updateBudgetController,
  deleteBudgetController
} from "../controllers/budgetController";

const router = Router();

/**
 * @swagger
 * /api/v1/budgets:
 *   get:
 *     summary: Get all budgets
 *     responses:
 *       200:
 *         description: A list of budgets
 */
router.get("/", getAllBudgetsController);

/**
 * @swagger
 * /api/v1/budgets/{id}:
 *   get:
 *     summary: Get a budget by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A single budget
 *       404:
 *         description: Budget not found
 */
router.get("/:id", getBudgetByIdController);

/**
 * @swagger
 * /api/v1/budgets:
 *   post:
 *     summary: Create a new budget
 *     responses:
 *       201:
 *         description: Budget created
 */
router.post("/", createBudgetController);

/**
 * @swagger
 * /api/v1/budgets/{id}:
 *   put:
 *     summary: Update a budget
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Budget updated
 *       404:
 *         description: Budget not found
 */
router.put("/:id", updateBudgetController);

/**
 * @swagger
 * /api/v1/budgets/{id}:
 *   delete:
 *     summary: Delete a budget
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Budget deleted
 *       404:
 *         description: Budget not found
 */
router.delete("/:id", deleteBudgetController);

export default router;