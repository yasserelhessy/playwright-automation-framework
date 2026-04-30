import { Page } from '@playwright/test';

export class BasePage {
    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }
    //Promise<void> indicates that this method does not return any value, but it is asynchronous and returns a promise that resolves when the navigation is complete.
    public async navigate(url: string): Promise<void> {
        await this.page.goto(url);
    }
    public async waitAndClick(selector: string): Promise<void> {
        await localStorage.isVisible(selector);
        await this.page.click(selector);
    }
    //Waite for the selector to be visible and then click on it. This is useful to ensure that the element is present in the DOM before attempting to interact with it, which can help prevent errors in your tests.
    public async WaitAndClickSelector(selector: string): Promise<void> {
        await this.page.waitForSelector(selector);
        await this.page.click(selector);
    }
}
