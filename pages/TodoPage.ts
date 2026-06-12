import { Page, Locator, expect } from "@playwright/test";


export class TodoPage {
    readonly page: Page;
    readonly newTodoInput: Locator;
    readonly chevronToggleAll: Locator;
    readonly todoList: Locator;
    readonly footer: Locator;
    readonly itemsLeftCount: Locator;
    readonly filterAll: Locator;
    readonly filterActive: Locator;
    readonly filterCompleted: Locator;
    readonly clearCompletedButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.newTodoInput = page.getByPlaceholder("What needs to be done?");
        this.chevronToggleAll = page.locator(".toggle-all");
        this.todoList = page.locator(".todo-list");
        this.footer = page.locator(".footer");
        this.itemsLeftCount = page.locator(".todo-count");
        this.filterAll = page.getByRole("link", { name: "All" });
        this.filterActive = page.getByRole("link", { name: "Active" });
        this.filterCompleted = page.getByRole("link", { name: "Completed" });
        this.clearCompletedButton = page.getByRole("button", { name: "Clear completed" });
    }

    //helpers

    todoListItem(label: string): Locator {
        return this.todoList.getByRole("listitem").filter({ hasText: label })
    }

    allItems(): Locator {
        return this.todoList.getByRole("listitem")
    }

    todoCheckbox(label: string): Locator {
        return this.todoListItem(label).locator(".toggle");
    }

    todoDelete(label: string): Locator {
        return this.todoListItem(label).locator(".destroy");
    }

    //objects

    async goto() {
        await this.page.goto("https://demo.playwright.dev/todomvc/#/");
    }
    async createTodo(label: string) {
        await this.newTodoInput.fill(label);
        await this.newTodoInput.press("Enter");
        await expect(this.todoListItem(label)).toBeVisible();
    }

    async addTodos(...labels: string[]) {
        for (const label of labels) {
            await this.createTodo(label);
        }
    }

    async editTodo(oldLabel: string, newLabel: string) {
        const item = this.todoListItem(oldLabel);
        await item.dblclick();
        const editInput = item.locator(".edit");
        await editInput.clear();
        await editInput.fill(newLabel);
        await editInput.press("Enter");
    }

    async toggleTodo(label: string) {
        await this.todoCheckbox(label).click();
    }

    async deleteTodo(label: string) {
        await this.todoListItem(label).hover();
        await this.todoDelete(label).click()
    }

    async cancelEditTodo(oldLabel: string, newLabel: string) {
        const item = this.todoListItem(oldLabel);
        await item.dblclick();
        const editInput = item.locator(".edit");
        await editInput.clear();
        await editInput.fill(newLabel);
        await editInput.press("Escape");
        await expect(item).toBeVisible();
    }

    async toggleWholeList() {
        await this.chevronToggleAll.click();
    }

    async filterAllFooter() {
        await this.filterAll.click()
    }

    async filterActiveFooter() {
        await this.filterActive.click()
    }

    async filterCompletedFooter() {
        await this.filterCompleted.click()
    }

    async clearAllComplete() {
        await this.clearCompletedButton.click();
    }

    //assertions

    async expectItemsLeft(count: number) {
        const label = count === 1 ? "1 item left" : `${count} items left`;
    }

    async expectInputCleared() {
        await expect(this.newTodoInput).toHaveValue("");
    }
};