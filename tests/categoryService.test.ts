import {
  addCategory,
  getCategories,
  getCategory,
  editCategory,
  removeCategory
} from "../src/services/categoryService";

describe("Category Service", () => {
  let createdCategoryId: string;

  test("should add a new category", () => {
    const category = addCategory({
      name: "Food",
      description: "Food and groceries",
      userId: "user1"
    });

    createdCategoryId = category.id as string;

    expect(category.name).toBe("Food");
    expect(category.id).toBeDefined();
  });

  test("should get all categories", () => {
    const categories = getCategories();
    expect(categories.length).toBeGreaterThan(0);
  });

  test("should get one category by id", () => {
    const category = getCategory(createdCategoryId);
    expect(category).toBeDefined();
    expect(category?.id).toBe(createdCategoryId);
  });

  test("should update a category", () => {
    const updatedCategory = editCategory(createdCategoryId, {
      name: "Bills",
      description: "Monthly bills",
      userId: "user1"
    });

    expect(updatedCategory).not.toBeNull();
    expect(updatedCategory?.name).toBe("Bills");
  });

  test("should delete a category", () => {
    const deleted = removeCategory(createdCategoryId);
    expect(deleted).toBe(true);
  });
});