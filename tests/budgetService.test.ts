import {
  addBudget,
  getBudgets,
  getBudget,
  editBudget,
  removeBudget
} from "../src/services/budgetService";

describe("Budget Service", () => {
  let createdBudgetId: string;

  test("should add a new budget", () => {
    const budget = addBudget({
      categoryId: "1",
      limitAmount: 500,
      month: "2026-04",
      userId: "user1"
    });

    createdBudgetId = budget.id as string;

    expect(budget.limitAmount).toBe(500);
    expect(budget.id).toBeDefined();
  });

  test("should get all budgets", () => {
    const budgets = getBudgets();
    expect(budgets.length).toBeGreaterThan(0);
  });

  test("should get one budget by id", () => {
    const budget = getBudget(createdBudgetId);
    expect(budget).toBeDefined();
    expect(budget?.id).toBe(createdBudgetId);
  });

  test("should update a budget", () => {
    const updatedBudget = editBudget(createdBudgetId, {
      categoryId: "1",
      limitAmount: 700,
      month: "2026-04",
      userId: "user1"
    });

    expect(updatedBudget).not.toBeNull();
    expect(updatedBudget?.limitAmount).toBe(700);
  });

  test("should delete a budget", () => {
    const deleted = removeBudget(createdBudgetId);
    expect(deleted).toBe(true);
  });
});