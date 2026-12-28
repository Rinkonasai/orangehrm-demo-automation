import { type Locator, type Page } from '@playwright/test';

export class LoginPage {
    readonly heading: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorAlert: Locator;
    readonly forgotPasswordText: Locator;

    constructor(private readonly page: Page) {
        this.heading = page.getByRole('heading', { name: 'Login' });
        this.usernameInput = page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.errorAlert = page.getByRole('alert');
        this.forgotPasswordText = page.getByText('Forgot your password?'); // plain text, not a link
    }

    async goto() {
        await this.page.goto('/web/index.php/auth/login');
    }

    async login(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    // The "Required" message under one field, e.g. requiredMessage('Password')
    requiredMessage(fieldLabel: string): Locator {
        return this.page.locator('.oxd-input-group').filter({ hasText: fieldLabel }).getByText('Required');
    }
}
