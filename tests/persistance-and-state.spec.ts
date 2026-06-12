import { test, expect } from "@playwright/test";
import { TodoPage } from "../pages/TodoPage";

test.describe("Persistance and State", () => {
    let todo: TodoPage;

    test.beforeEach(async ({ page }) => {
        todo = new TodoPage(page);
        await todo.goto();
    });

    test("#23. Todos persist across page reload (localStorage)", async ({ page }) => {
        await todo.addTodos("one", "two", "three");
        await todo.toggleTodo("two");
        await expect(todo.expectItemsLeft(3)).toBeTruthy();
        await page.reload();
        await expect(todo.allItems().nth(0)).toHaveText("one");
        await expect(todo.allItems().nth(1)).toHaveText("two");
        await expect(todo.todoListItem("two")).toHaveClass("completed");
        await expect(todo.allItems().nth(2)).toHaveText("three");
        await expect(todo.expectItemsLeft(3)).toBeTruthy();
    });

    test("#24. Footer does not render when todo list is empty", async ({ page }) => {
        await page.reload();
        await expect(page.url()).toContain("/#/");
        await expect(todo.footer).not.toBeVisible();
    });
});