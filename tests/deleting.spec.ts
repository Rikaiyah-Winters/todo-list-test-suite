import { test, expect } from "@playwright/test";
import { TodoPage } from "../pages/TodoPage";

test.describe("Deleting Todo Items", () => {
    let todo: TodoPage;

    test.beforeEach(async ({ page }) => {
        todo = new TodoPage(page);
        await todo.goto();
    });

    test("#17. Delete a single todo with the X button", async ({ page }) => {
        await todo.createTodo("First");
        await expect(todo.footer).toBeVisible();
        await expect(todo.expectItemsLeft(1)).toBeTruthy();
        await todo.deleteTodo("First");
        await expect(todo.footer).not.toBeVisible();
    });

    test("#18. Clear all completed todos at once", async ({ page }) => {
        await todo.addTodos("one", "two", "three");
        await todo.toggleTodo("three");

        await expect(todo.todoListItem("one")).not.toHaveClass("completed");
        await expect(todo.todoListItem("two")).not.toHaveClass("completed");
        await expect(todo.todoListItem("three")).toHaveClass("completed");

        await todo.toggleWholeList();

        await expect(todo.todoListItem("one")).toHaveClass("completed");
        await expect(todo.todoListItem("two")).toHaveClass("completed");
        await expect(todo.todoListItem("three")).toHaveClass("completed");

        await todo.clearAllComplete();

        await expect(todo.footer).not.toBeVisible();
    });

});