import { db } from "../config/firebase";
import { Expense } from "../models/Expense";

const collectionName = "expenses";

export const getAllExpenses = async (): Promise<Expense[]> => {
  const snapshot = await db.collection(collectionName).get();

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<Expense, "id">)
  }));
};

export const getExpenseById = async (id: string): Promise<Expense | null> => {
  const doc = await db.collection(collectionName).doc(id).get();

  if (!doc.exists) {
    return null;
  }

  return {
    id: doc.id,
    ...(doc.data() as Omit<Expense, "id">)
  };
};

export const getExpensesByUserId = async (
  userId: string
): Promise<Expense[]> => {
  const snapshot = await db
    .collection(collectionName)
    .where("userId", "==", userId)
    .get();

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<Expense, "id">)
  }));
};

export const createExpense = async (expense: Expense): Promise<Expense> => {
  const { id, ...expenseData } = expense;

  const docRef = await db.collection(collectionName).add(expenseData);

  return {
    id: docRef.id,
    ...expenseData
  };
};

export const updateExpense = async (
  id: string,
  updatedExpense: Partial<Expense>
): Promise<Expense | null> => {
  const docRef = db.collection("expenses").doc(id);
  const doc = await docRef.get();

  if (!doc.exists) {
    return null;
  }

  await docRef.update(updatedExpense);

  const updatedDoc = await docRef.get();

  return {
    id: updatedDoc.id,
    ...(updatedDoc.data() as Omit<Expense, "id">)
  };
};

export const deleteExpense = async (id: string): Promise<boolean> => {
  const docRef = db.collection(collectionName).doc(id);
  const doc = await docRef.get();

  if (!doc.exists) {
    return false;
  }

  await docRef.delete();
  return true;
};