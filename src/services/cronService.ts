import cron from "node-cron";

export const startCronJob = (): void => {
  cron.schedule("* * * * *", () => {
    console.log("Running scheduled monthly summary task...");
  });
};