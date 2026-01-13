import { type Page, type Locator, expect } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly submitButton: Locator;
    readonly errorMessage: Locator;
    getStartedButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.username = page.locator('#username');
        this.password = page.locator('#password');
        this.submitButton = page.locator('button[type="submit"]');
        this.getStartedButton = page.locator('a', { hasText: 'Swag Labs' });
        this.errorMessage = page.locator('.error, .error-message');
    }

    async goto(path = 'https://www.saucedemo.com') {
        await this.page.goto(path);
    }

    async login(user: string, pass: string) {
        await this.username.fill(user);
        await this.password.fill(pass);
        await this.submitButton.click();
    }
    async getStarted() {
        await expect(this.getStartedButton).toBeVisible();
    }
    async getErrorText() {
        return (await this.errorMessage.textContent()) ?? '';
    }
}