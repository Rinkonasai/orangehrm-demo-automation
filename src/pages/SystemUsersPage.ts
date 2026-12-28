import { expect, type Locator, type Page } from '@playwright/test';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { FormField } from '../components/FormField';

export class SystemUsersPage {
    readonly username: FormField;
    readonly userRole: FormField;
    readonly searchButton: Locator;
    readonly resetButton: Locator;
    readonly rows: Locator;
    readonly recordsFound: Locator;
    readonly noRecordsFound: Locator;
    readonly confirmDialog: ConfirmDialog;

    constructor(private readonly page: Page) {
        this.username = new FormField(page, 'Username');
        this.userRole = new FormField(page, 'User Role');
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.resetButton = page.getByRole('button', { name: 'Reset' });
        this.rows = page.getByRole('row').filter({ has: page.getByRole('cell') }); // leaves out the header row
        this.recordsFound = page.getByText(/\(\d+\) Records? Found/);
        this.noRecordsFound = page.locator('.orangehrm-paper-container').getByText('No Records Found');
        this.confirmDialog = new ConfirmDialog(page);
    }

    async goto() {
        await this.page.goto('/web/index.php/admin/viewSystemUsers');
        // Searching before the full list has loaded would lose the search results
        await expect(this.recordsFound).toBeVisible();
    }

    async searchByUsername(username: string) {
        await this.username.fill(username);
        await this.searchButton.click();
    }

    async openEdit(username: string) {
        await this.row(username).locator('.bi-pencil-fill').click();
    }

    // Opens the pop-up only, so a test can choose confirmDialog.confirm() or confirmDialog.cancel()
    async openDelete(username: string) {
        await this.row(username).locator('.bi-trash').click();
    }

    row(text: string): Locator {
        return this.rows.filter({ hasText: text });
    }
}
