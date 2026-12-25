import { test, expect} from '@playwright/test'
import { HomePage } from '../../pages/HomePage'
import { BasketPage } from '../../pages/BasketPage'

test.describe("Shopping basket", () => {
    let homePage: HomePage;
    let basketPage: BasketPage;

    test.beforeEach(async ({page}) => {
        homePage = new HomePage(page);
        basketPage = new BasketPage(page);

        await homePage.goto();
        await homePage.closeWelcomeBanner();
    });

    test('Search, add product to basket, update quantity and remove it', async () =>{
        const productName = 'Apple Juice (1000ml)';

        await homePage.searchProduct(productName);
        await homePage.addProductToBasket(productName);
        await homePage.goToBasket();

        const productRow = basketPage.getProductRow(productName);
        await expect(productRow).toBeVisible();
        await expect(basketPage.checkoutButton).toBeEnabled();

        await basketPage.increaseQuantity(productName);
        await expect(productRow).toContainText('2');

        await basketPage.decreaseQuantity(productName);
        await expect(productRow).toContainText('1');

        await basketPage.removeProduct(productName);
        await expect(productRow).not.toBeVisible();
        await expect(basketPage.checkoutButton).toBeDisabled();
    });

})