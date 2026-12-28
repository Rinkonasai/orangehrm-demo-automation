import { expect, type Locator, type Page } from '@playwright/test';
import { FormField } from '../components/FormField';

// Dates use the demo's format: yyyy-dd-mm
export class LeaveListPage {
    readonly fromDate: FormField;
    readonly toDate: FormField;
    readonly status: FormField;
    readonly employeeName: FormField;
    readonly searchButton: Locator;
    readonly rows: Locator;
    readonly noRecordsFound: Locator;

    constructor(private readonly page: Page) {
        this.fromDate = new FormField(page, 'From Date');
        this.toDate = new FormField(page, 'To Date');
        this.status = new FormField(page, 'Show Leave with Status');
        this.employeeName = new FormField(page, 'Employee Name');
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.rows = page.getByRole('row').filter({ has: page.getByRole('cell') }); // leaves out the header row
        this.noRecordsFound = page.locator('.orangehrm-paper-container').getByText('No Records Found');
    }

    async goto() {
        await this.page.goto('/web/index.php/leave/viewLeaveList');
        // The list may be empty, so either result means it has finished loading
        await expect(this.rows.or(this.noRecordsFound).first()).toBeVisible();
    }

    async fillDates(from: string, to: string) {
        await this.fromDate.fill(from);
        await this.fromDate.input.press('Tab');
        await this.toDate.fill(to);
        await this.toDate.input.press('Tab');
    }

    row(text: string): Locator {
        return this.rows.filter({ hasText: text });
    }
}
