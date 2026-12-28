import { expect, type Locator, type Page } from '@playwright/test';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { FormField } from '../components/FormField';

export class EmployeeListPage {
    readonly employeeName: FormField;
    readonly employeeId: FormField;
    readonly searchButton: Locator;
    readonly recordsFound: Locator;
    readonly noRecordsFound: Locator;
    readonly confirmDialog: ConfirmDialog;

    constructor(private readonly page: Page) {
        this.employeeName = new FormField(page, 'Employee Name');
        this.employeeId = new FormField(page, 'Employee Id');
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.recordsFound = page.getByText(/\(\d+\) Records? Found/);
        this.noRecordsFound = page.locator('.orangehrm-paper-container').getByText('No Records Found');
        this.confirmDialog = new ConfirmDialog(page);
    }

    async goto() {
        await this.page.goto('/web/index.php/pim/viewEmployeeList');
        // Searching before the full list has loaded would lose the search results
        await expect(this.recordsFound).toBeVisible();
    }

    async searchByName(name: string) {
        await this.employeeName.pickSuggestion(name);
        await this.searchButton.click();
    }

    async searchById(employeeId: string) {
        await this.employeeId.fill(employeeId);
        await this.searchButton.click();
    }

    async deleteEmployee(employeeId: string) {
        await this.searchById(employeeId);
        await this.row(employeeId).locator('.bi-trash').click();
        await this.confirmDialog.confirm();
    }

    row(text: string): Locator {
        return this.page.getByRole('row').filter({ hasText: text });
    }
}
