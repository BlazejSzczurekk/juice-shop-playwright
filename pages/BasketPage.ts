import {Page, Locator} from '@playwright/test'

export class BasketPage{
    readonly page: Page;
    readonly checkoutButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    }
    
    getProductRow(productName: string): Locator {
        return this.page.getByRole('row').filter({hasText: productName});
    }

    async increaseQuantity(productName: string){
        const row = this.getProductRow(productName);
        await row.getByRole('button').filter({ hasText: /^$/ }).nth(1).click();
    }
    async decreaseQuantity(productName: string){
        const row = this.getProductRow(productName);
        await row.getByRole('button').filter({ hasText: /^$/ }).first().click();
    }
    async removeProduct(productName:string){
        const row = this.getProductRow(productName);
        await row.getByRole('button').filter({ hasText: /^$/ }).nth(2).click();
    }


}