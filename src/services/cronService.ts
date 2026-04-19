import cron from "node-cron";
import { getExpenses } from "./expenseService";

export const startCronJob = (): void => {
  cron.schedule("* * * * *", () => {
    const expenses = getExpenses();

    let total = 0;

    for (const expense of expenses) {
      total += expense.amount;
    }

    console.log("Running scheduled monthly summary task...");
    console.log(`Current total expenses: $${total}`);
  });
};