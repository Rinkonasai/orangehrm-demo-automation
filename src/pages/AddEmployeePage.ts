import { expect, type Locator, type Page } from '@playwright/test';
import { FormField } from '../components/FormField';

export class AddEmployeePage {
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly employeeId: FormField;
    readonly createLoginSwitch: Locator;
    readonly username: FormField;
    readonly password: FormField;
    readonly confirmPassword: FormField;
    readonly saveButton: Locator;

    constructor(private readonly page: Page) {
        this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
        this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
        this.employeeId = new FormField(page, 'Employee Id');
        this.createLoginSwitch = page.locator('.oxd-switch-input');
        this.username = new FormField(page, 'Username');
        this.password = new FormField(page, /^Password/);
        this.confirmPassword = new FormField(page, 'Confirm Password');
        this.saveButton = page.getByRole('button', { name: 'Save' });
    }

    async goto() {
        await this.page.goto('/web/index.php/pim/addEmployee');
        // The site fills in an Employee Id after the page appears and would overwrite ours
        await expect(this.employeeId.input).not.toHaveValue('');
    }

    async addEmployee(firstName: string, lastName: string, employeeId: string) {
        await this.fillDetails(firstName, lastName, employeeId);
        await this.saveButton.click();
    }

    async addEmployeeWithLogin(firstName: string, lastName: string, employeeId: string, username: string, password: string) {
        await this.fillDetails(firstName, lastName, employeeId);
        await this.createLoginSwitch.click();
        await this.username.fill(username);
        await this.password.fill(password);
        await this.confirmPassword.fill(password);
        await this.saveButton.click();
    }

    // The "Required" message under one name box, e.g. nameRequiredMessage('First Name')
    nameRequiredMessage(placeholder: string): Locator {
        return this.page
            .locator('.oxd-input-group')
            .filter({ has: this.page.getByPlaceholder(placeholder) })
            .last()
            .getByText('Required');
    }

    private async fillDetails(firstName: string, lastName: string, employeeId: string) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.employeeId.fill(employeeId);
    }
}
