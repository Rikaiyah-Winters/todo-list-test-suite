import { test, expect } from "@playwright/test";
import { TodoPage } from "../pages/TodoPage";

test.describe("Todo Creation Tests", () => {

    let todo: TodoPage;

    test.beforeEach(async ({ page }) => {
        todo = new TodoPage(page);
        await todo.goto()
    })

    test("#1. Create a new todo list item", async ({ page }) => {
        await todo.createTodo("one");
        //check item count
        await todo.expectItemsLeft(1);
        //check that input is empty
        await todo.expectInputCleared();
    })

    test("#2. Add multiple todos sequentially", async ({ page }) => {
        await todo.addTodos("one", "two", "three");
        //check that they exist
        const items = todo.allItems()
        await expect(items).toHaveCount(3)
        //check that they exist in the correct order
        await expect(items.nth(0)).toHaveText("one")
        await expect(items.nth(1)).toHaveText("two")
        await expect(items.nth(2)).toHaveText("three")
        //check that items left list is 3
        await todo.expectItemsLeft(3)
        //check that the input is empty
        await todo.expectInputCleared();
    })

    test("#3. Pressing Enter on empty input does not create a todo", async ({ page }) => {
        await todo.newTodoInput.focus()
        await todo.newTodoInput.fill("");
        await todo.newTodoInput.press("Enter");
        await expect(todo.allItems()).toHaveCount(0);
        await expect(todo.footer).not.toBeVisible()
    })

    test("#4. Whitespace only input does not create a todo", async ({ page }) => {
        await todo.newTodoInput.fill("    ");
        await todo.newTodoInput.press("Enter");
        await expect(todo.allItems()).toHaveCount(0);
        await expect(todo.footer).not.toBeVisible();
    })

    test("#5. Leading and trailing whitespace is trimmed in todo text", async ({ page }) => {
        await todo.createTodo("   Read a novella   ");
        await expect(todo.allItems().first()).toHaveText("Read a novella");
        //keep in mind that you're only checking the white space here, not other things like
        //anything in the footer
    })

    test("#6. Very long todo title is handled without breaking layout", async ({ page }) => {
        const longText = "A".repeat(100);

        await todo.newTodoInput.fill(longText);
        await todo.newTodoInput.press("Enter");

        await expect(todo.allItems().first()).toBeVisible();

        const bodyWidth = await todo.page.evaluate(() => document.body.scrollWidth)
        const viewportWidth = todo.page.viewportSize()!.width //need to ask for an explaination on this
        expect(bodyWidth).toBeLessThanOrEqual(viewportWidth);
        //makes sure that the html body isn't busting out to outgrow the viewport i guess

    })
})