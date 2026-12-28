import { type Locator, type Page } from '@playwright/test';
import { FormField } from '../components/FormField';

export class AddEntitlementPage {
    readonly employeeName: FormField;
    readonly leaveType: FormField;
    readonly leavePeriod: FormField;
    readonly entitlement: FormField;
    readonly saveButton: Locator;
    readonly confirmButton: Locator;

    constructor(private readonly page: Page) {
        this.employeeName = new FormField(page, 'Employee Name');
        this.leaveType = new FormField(page, 'Leave Type');
        this.leavePeriod = new FormField(page, 'Leave Period');
        this.entitlement = new FormField(page, /^Entitlement/);
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.confirmButton = page.getByRole('button', { name: 'Confirm' });
    }

    async goto() {
        await this.page.goto('/web/index.php/leave/addLeaveEntitlement');
    }

    async addEntitlement(employeeName: string, leaveType: string, year: number, days: number) {
        await this.employeeName.pickSuggestion(employeeName);
        await this.leaveType.select(leaveType);
        await this.leavePeriod.select(`${year}-01-01`);
        await this.entitlement.fill(String(days));
        await this.saveButton.click();
        await this.confirmButton.click();
    }
}
