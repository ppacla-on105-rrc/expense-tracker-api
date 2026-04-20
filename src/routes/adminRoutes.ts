import { Router } from "express";
import { firebaseAuth } from "../middleware/firebaseAuth";
import { requireAdmin } from "../middleware/requireAdmin";
import { getAllExpensesAdminController } from "../controllers/adminController";

const router = Router();

router.get("/expenses", firebaseAuth, requireAdmin, getAllExpensesAdminController);

export default router;