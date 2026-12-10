import { Page, Locator } from '@playwright/test'

export class HomePage {
    readonly page: Page;
    readonly dismissWelcomeBanner: Locator;
    readonly loginButton: Locator;
    readonly accountMenuButton: Locator;
    readonly basketButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.dismissWelcomeBanner = page.getByRole('button', { name: 'Close Welcome Banner' });
        this.accountMenuButton = page.getByRole('button', { name: 'Show/hide account menu' });
        this.loginButton = page.getByRole('menuitem', { name: 'Go to login page' });
        this.basketButton = page.getByRole('button', { name: 'Show the shopping cart' });
    }
    
    async goto(){
        await this.page.goto('/');
    }

    async closeWelcomeBanner() {
            await this.dismissWelcomeBanner.click();  
    }

    async goToLoginPage(){
        await this.accountMenuButton.click();
        await this.loginButton.click();
    }

}