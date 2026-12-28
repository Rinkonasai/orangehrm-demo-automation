import { type Locator, type Page } from '@playwright/test';
import { FormField } from '../components/FormField';

export class AddUserPage {
    readonly userRole: FormField;
    readonly employeeName: FormField;
    readonly status: FormField;
    readonly username: FormField;
    readonly password: FormField;
    readonly confirmPassword: FormField;
    readonly saveButton: Locator;

    constructor(private readonly page: Page) {
        this.userRole = new FormField(page, 'User Role');
        this.employeeName = new FormField(page, 'Employee Name');
        this.status = new FormField(page, 'Status');
        this.username = new FormField(page, 'Username');
        this.password = new FormField(page, /^Password/);
        this.confirmPassword = new FormField(page, 'Confirm Password');
        this.saveButton = page.getByRole('button', { name: 'Save' });
    }

    async goto() {
        await this.page.goto('/web/index.php/admin/saveSystemUser');
    }

    async addUser(role: string, status: string, employeeName: string, username: string, password: string) {
        await this.userRole.select(role);
        await this.status.select(status);
        await this.employeeName.pickSuggestion(employeeName);
        await this.username.fill(username);
        await this.password.fill(password);
        await this.confirmPassword.fill(password);
        await this.saveButton.click();
    }
}
