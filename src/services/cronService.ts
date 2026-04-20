import cron from "node-cron";
import { getExpenses } from "./expenseService";

export const startCronJob = (): void => {
  cron.schedule("* * * * *", async () => {
    const expenses = await getExpenses();

    let total = 0;

    for (const expense of expenses) {
      const amount = Number(expense.amount);

      if (!isNaN(amount)) {
        total += amount;
      }
    }

    console.log("Running scheduled monthly summary task...");
    console.log(`Current total expenses: $${total}`);
  });
};