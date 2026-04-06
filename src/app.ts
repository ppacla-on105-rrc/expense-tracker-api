import express, { Express } from "express";
import cors from "cors";
import helmet from "helmet";
import expenseRoutes from "./routes/expenseRoutes";

const app: Express = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.get("/api/v1/health", (req, res) => {
  res.status(200).json({ message: "Expense Tracker API is running" });
});

app.use("/api/v1/expenses", expenseRoutes);

export default app;