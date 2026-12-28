import { expect, type Locator, type Page } from '@playwright/test';
import { FormField } from '../components/FormField';

// Dates use the demo's format: yyyy-dd-mm
export class AssignLeavePage {
    readonly employeeName: FormField;
    readonly leaveType: FormField;
    readonly leaveBalance: FormField;
    readonly fromDate: FormField;
    readonly toDate: FormField;
    readonly assignButton: Locator;
    readonly dialog: Locator;

    constructor(private readonly page: Page) {
        this.employeeName = new FormField(page, 'Employee Name');
        this.leaveType = new FormField(page, 'Leave Type');
        this.leaveBalance = new FormField(page, 'Leave Balance');
        this.fromDate = new FormField(page, 'From Date');
        this.toDate = new FormField(page, 'To Date');
        this.assignButton = page.getByRole('button', { name: 'Assign' });
        this.dialog = page.getByRole('dialog');
    }

    async goto() {
        await this.page.goto('/web/index.php/leave/assignLeave');
    }

    async fillDates(from: string, to: string) {
        await this.fromDate.fill(from);
        await this.fromDate.input.press('Tab');
        // The site copies From Date into To Date, so wait for that before typing over it
        await expect(this.toDate.input).toHaveValue(from);
        await this.toDate.fill(to);
        await this.toDate.input.press('Tab');
    }

    // Fills the form without clicking Assign, so a test can check the balance first
    async fillLeave(employeeName: string, leaveType: string, from: string, to: string) {
        await this.employeeName.pickSuggestion(employeeName);
        await this.leaveType.select(leaveType);
        await this.fillDates(from, to);
    }
}
