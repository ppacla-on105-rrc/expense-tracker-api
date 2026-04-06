import { Router } from "express";
import {
  getAllBudgetsController,
  getBudgetByIdController,
  createBudgetController,
  updateBudgetController,
  deleteBudgetController
} from "../controllers/budgetController";

const router = Router();

router.get("/", getAllBudgetsController);
router.get("/:id", getBudgetByIdController);
router.post("/", createBudgetController);
router.put("/:id", updateBudgetController);
router.delete("/:id", deleteBudgetController);

export default router;