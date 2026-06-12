import { test, expect } from "@playwright/test";
import { TodoPage } from "../pages/TodoPage";

test.describe("Todo Completion Tests", () => {
    let todo: TodoPage;

    test.beforeEach(async ({ page }) => {
        todo = new TodoPage(page);
        await todo.goto();
    })

    test("#7. Mark a single todo as complete", async ({ page }) => {
        await todo.createTodo("Code");
        await todo.expectItemsLeft(1);

        await todo.toggleTodo("Code");
        await expect(todo.todoListItem("Code")).toHaveClass("completed");
        await todo.expectItemsLeft(0);
    });

    test("#8. Uncheck a completed todo (toggle off)", async ({ page }) => {
        await todo.createTodo("Code");
        await todo.expectItemsLeft(1);

        await todo.toggleTodo("Code");
        await expect(todo.todoListItem("Code")).toHaveClass("completed");
        await todo.expectItemsLeft(0);

        await todo.toggleTodo("Code");
        await todo.expectItemsLeft(0);
        await expect(todo.todoListItem("Code")).not.toHaveClass("completed");
    });

    test("#9. Mark all todos complete with toggle all chevron", async ({ page }) => {
        await todo.addTodos("Code", "Apply", "Network");
        const items = todo.allItems();
        await expect(items.nth(0)).toHaveText("Code");
        await expect(items.nth(1)).toHaveText("Apply");
        await expect(items.nth(2)).toHaveText("Network");
        await todo.expectItemsLeft(3);

        await todo.toggleWholeList();

        await todo.expectItemsLeft(0);
        //ask how to make this into a simple loop
        await expect(todo.todoListItem("Code")).toHaveClass("completed");
        await expect(todo.todoListItem("Apply")).toHaveClass("completed");
        await expect(todo.todoListItem("Network")).toHaveClass("completed");
    });

    test("#10. Toggle all when some are already complete - marks remaining active ones", async ({ page }) => {
        await todo.addTodos("one", "two", "three");
        await todo.toggleTodo("three");

        await expect(todo.todoListItem("one")).not.toHaveClass("completed");
        await expect(todo.todoListItem("two")).not.toHaveClass("completed");
        await expect(todo.todoListItem("three")).toHaveClass("completed");

        await todo.toggleWholeList();

        await expect(todo.todoListItem("one")).toHaveClass("completed");
        await expect(todo.todoListItem("two")).toHaveClass("completed");
        await expect(todo.todoListItem("three")).toHaveClass("completed");
    });

    test("#11. Toggle all when all are complete - unchecks all", async ({ page }) => {
        await todo.addTodos("one", "two", "three");

        await expect(todo.todoListItem("one")).not.toHaveClass("completed");
        await expect(todo.todoListItem("two")).not.toHaveClass("completed");
        await expect(todo.todoListItem("three")).not.toHaveClass("completed");

        await todo.toggleWholeList();

        await expect(todo.todoListItem("one")).toHaveClass("completed");
        await expect(todo.todoListItem("two")).toHaveClass("completed");
        await expect(todo.todoListItem("three")).toHaveClass("completed");

        await todo.toggleWholeList();

        await expect(todo.todoListItem("one")).not.toHaveClass("completed");
        await expect(todo.todoListItem("two")).not.toHaveClass("completed");
        await expect(todo.todoListItem("three")).not.toHaveClass("completed");
    })
})