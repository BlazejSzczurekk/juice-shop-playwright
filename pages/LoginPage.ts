import {Page, Locator} from '@playwright/test'

export class LoginPage{
    readonly page: Page;
    readonly emailTextBox: Locator;
    readonly passwordTextBox: Locator;
    readonly loginButton: Locator;
    readonly backToHomePage: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page){
        this.page = page;
        this.emailTextBox = page.getByRole('textbox', { name: 'Text field for the login email' });
        this.passwordTextBox = page.getByRole('textbox', { name: 'Text field for the login password' });
        this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
        this.backToHomePage = page.getByRole('button', { name: 'Back to homepage' });
        this.errorMessage = page.getByText('Invalid email or password.');
    }

    async login(email: string, password: string){
        await this.emailTextBox.fill(email);
        await this.passwordTextBox.fill(password);
        await this.loginButton.click();
    }

}
