import {
  addExpense,
  getExpenses,
  getExpense,
  editExpense,
  removeExpense
} from "../src/services/expenseService";

describe("Expense Service", () => {
  let createdExpenseId: string;

  test("should add a new expense", () => {
    const expense = addExpense({
      title: "Groceries",
      amount: 50,
      date: "2026-04-05",
      categoryId: "1",
      userId: "user1"
    });

    createdExpenseId = expense.id as string;

    expect(expense.title).toBe("Groceries");
    expect(expense.amount).toBe(50);
    expect(expense.id).toBeDefined();
  });

  test("should get all expenses", () => {
    const expenses = getExpenses();
    expect(expenses.length).toBeGreaterThan(0);
  });

  test("should get one expense by id", () => {
    const expense = getExpense(createdExpenseId);
    expect(expense).toBeDefined();
    expect(expense?.id).toBe(createdExpenseId);
  });

  test("should update an expense", () => {
    const updatedExpense = editExpense(createdExpenseId, {
      title: "Updated Groceries",
      amount: 75,
      date: "2026-04-05",
      categoryId: "1",
      userId: "user1"
    });

    expect(updatedExpense).not.toBeNull();
    expect(updatedExpense?.title).toBe("Updated Groceries");
    expect(updatedExpense?.amount).toBe(75);
  });

  test("should delete an expense", () => {
    const deleted = removeExpense(createdExpenseId);
    expect(deleted).toBe(true);
  });
});

test("should get expenses by user id", () => {
  addExpense({
    title: "Gas",
    amount: 80,
    date: "2026-04-20",
    categoryId: "2",
    userId: "user2"
  });

  const userExpenses = getExpenses().filter(
    (expense) => expense.userId === "user2"
  );

  expect(userExpenses.length).toBeGreaterThan(0);
  expect(userExpenses[0].userId).toBe("user2");
});