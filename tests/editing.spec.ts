import { test, expect } from "@playwright/test";
import { TodoPage } from "../pages/TodoPage";

test.describe("Editing Todo Tests", () => {
    let todo: TodoPage;

    test.beforeEach(async ({ page }) => {
        todo = new TodoPage(page);
        await todo.goto();
    })

    test("#12. Edit an existing todo by double-clicking", async ({ page }) => {
        await todo.createTodo("First");
        const item = todo.allItems().first()
        await item.dblclick();
        await expect(item).toHaveClass("editing");
    });

    test("#13. Save edited todo by pressing Enter", async ({ page }) => {
        await todo.createTodo("First");
        await expect(todo.allItems().first()).toHaveText("First");
        await todo.editTodo("First", "Second");
        await expect(todo.allItems().first()).toHaveText("Second");
    });

    test("#14. Save edited todo by blurring (clicking away)", async ({ page }) => {
        await todo.createTodo("First");
        await expect(todo.allItems().first()).toHaveText("First");
        const item = todo.todoListItem("First");
        await item.dblclick();
        await expect(item).toHaveClass("editing");
        const editItem = item.locator(".edit");
        await editItem.clear();
        await editItem.fill("Second");
        await editItem.blur();
        await expect(todo.allItems().first()).toHaveText("Second");
    });

    test("#15. Cancel edit with Escape key restores original text", async ({ page }) => {
        await todo.createTodo("First");
        await expect(todo.allItems().first()).toHaveText("First");
        const item = todo.todoListItem("First");
        await item.dblclick();
        await expect(item).toHaveClass("editing");
        const editItem = item.locator(".edit");
        await editItem.clear();
        await editItem.fill("Second");
        await editItem.press("Escape");
        await expect(todo.allItems().first()).toHaveText("First");
    });

    test("#16. Saving an empty edit deletes the todo", async ({ page }) => {
        await todo.createTodo("First");
        await expect(todo.allItems().first()).toHaveText("First");
        await expect(todo.expectItemsLeft(1)).toBeTruthy();
        await expect(todo.footer).toBeVisible();
        const item = todo.todoListItem("First");
        await item.dblclick();
        await expect(item).toHaveClass("editing");
        const editItem = item.locator(".edit");
        await editItem.clear();
        await editItem.press("Enter");
        await expect(todo.footer).not.toBeVisible();

    });
})