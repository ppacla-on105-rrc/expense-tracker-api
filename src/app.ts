import express, { Express } from "express";
import cors from "cors";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger";
import expenseRoutes from "./routes/expenseRoutes";
import categoryRoutes from "./routes/categoryRoutes";
import budgetRoutes from "./routes/budgetRoutes";
import adminRoutes from "./routes/adminRoutes";

const app: Express = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.get("/api/v1/health", (req, res) => {
  res.status(200).json({ message: "Expense Tracker API is running" });
});

app.use("/api/v1/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/api/v1/expenses", expenseRoutes);
app.use("/api/v1/categories", categoryRoutes);
app.use("/api/v1/budgets", budgetRoutes);
app.use("/api/v1/admin", adminRoutes);

export default app;