import { Page, Locator } from '@playwright/test'

export class HomePage {
    readonly page: Page;
    readonly dismissWelcomeBanner: Locator;
    readonly loginButton: Locator;
    readonly accountMenuButton: Locator;
    readonly basketButton: Locator;
    readonly searchButton: Locator;
    readonly searchInput: Locator;

    constructor(page: Page) {
        this.page = page;
        this.dismissWelcomeBanner = page.getByRole('button', { name: 'Close Welcome Banner' });
        this.accountMenuButton = page.getByRole('button', { name: 'Show/hide account menu' });
        this.loginButton = page.getByRole('menuitem', { name: 'Go to login page' });
        this.basketButton = page.getByRole('button', { name: 'Show the shopping cart' });
        this.searchButton = page.getByRole('button', { name: 'Open search' });
        this.searchInput = page.getByRole('textbox');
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

    async searchProduct(productName: string){
        await this.searchButton.click();
        await this.searchInput.fill(productName)
        await this.searchInput.press('Enter');
    }

    async addProductToBasket(productName: string){
        const productCard = this.page.getByRole('article').filter({ has: this.page.getByText(productName, {exact: true}) });
        await productCard.getByLabel('Add to Basket').click();
    }
    async goToBasket() {
        await this.basketButton.click();
    }

}