import { type Locator, type Page } from '@playwright/test';
import { FormField } from '../components/FormField';

export class ResetPasswordPage {
    readonly heading: Locator;
    readonly username: FormField;
    readonly cancelButton: Locator;
    readonly resetPasswordButton: Locator;

    constructor(private readonly page: Page) {
        this.heading = page.getByRole('heading', { name: 'Reset Password' });
        this.username = new FormField(page, 'Username');
        this.cancelButton = page.getByRole('button', { name: 'Cancel' });
        this.resetPasswordButton = page.getByRole('button', { name: 'Reset Password' });
    }

    async goto() {
        await this.page.goto('/web/index.php/auth/requestPasswordResetCode');
    }
}
