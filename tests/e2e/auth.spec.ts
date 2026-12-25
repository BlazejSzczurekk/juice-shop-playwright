import {test, expect} from '@playwright/test'
import { HomePage } from '../../pages/HomePage'
import { LoginPage } from '../../pages/LoginPage'

test.describe('Authentication', () => {
    let homePage: HomePage;
    let loginPage: LoginPage;

    test.beforeEach(async ({page}) => {
        homePage = new HomePage(page);
        loginPage = new LoginPage(page);

        await homePage.goto();
        await homePage.closeWelcomeBanner();
        await homePage.goToLoginPage();
    });

    test('should login successfully with valid credentials', async () => {
        const email = process.env.TEST_USER_EMAIL!;
        const password = process.env.TEST_USER_PASSWORD!;

        await loginPage.login(email, password);

        await expect(homePage.basketButton).toBeVisible();

    });

    test('should display an error with invalid email/password', async () => {
        await loginPage.login('bade@mail.com', 'wrongpass');
        await expect(loginPage.errorMessage).toBeVisible();
    });
})