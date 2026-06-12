import { test, expect } from "@playwright/test";
import { TodoPage } from "../pages/TodoPage";

test.describe("Filtering the Todo Items", () => {
    let todo: TodoPage;

    test.beforeEach(async ({ page }) => {
        todo = new TodoPage(page);
        await todo.goto();
    });

    test("#19. 'Active' filter shows only uncompleted todos", async ({ page }) => {
        await todo.addTodos("one", "two", "three");
        await todo.toggleTodo("one");
        await todo.filterActiveFooter();

        await expect(todo.todoListItem("one")).not.toBeVisible();
        await expect(todo.todoListItem("two")).toBeVisible();
        await expect(todo.todoListItem("three")).toBeVisible();

        await expect(page.url()).toContain("/#/active");
    });

    test("#20. 'Completed' filter shows only completed todos", async ({ page }) => {
        await todo.addTodos("one", "two", "three");
        await todo.toggleTodo("one");
        await todo.filterCompletedFooter();

        await expect(todo.todoListItem("one")).toBeVisible();
        await expect(todo.todoListItem("two")).not.toBeVisible();
        await expect(todo.todoListItem("three")).not.toBeVisible();

        await expect(page.url()).toContain("/#/completed");
    });

    test("#21. 'All' filter restores full list view", async ({ page }) => {
        await todo.addTodos("one", "two", "three");
        await todo.toggleTodo("one");
        await todo.filterCompletedFooter();

        await expect(todo.todoListItem("one")).toBeVisible();
        await expect(todo.todoListItem("two")).not.toBeVisible();
        await expect(todo.todoListItem("three")).not.toBeVisible();

        await expect(page.url()).toContain("/#/completed");

        await todo.filterAllFooter();
        await expect(todo.todoListItem("one")).toBeVisible();
        await expect(todo.todoListItem("two")).toBeVisible();
        await expect(todo.todoListItem("three")).toBeVisible();

        await expect(page.url()).toContain("/#/");

    });

    test("#22. Filter persists on page refresh", async ({ page }) => {
        await todo.addTodos("one", "two", "three");
        await todo.toggleTodo("one");
        await todo.filterCompletedFooter();
        await expect(page.url()).toContain("/#/completed");
        await page.reload();
        await expect(page.url()).toContain("/#/completed");
    });
});