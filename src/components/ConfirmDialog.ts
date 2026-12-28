import { type Locator, type Page } from '@playwright/test';

// The "Are you Sure?" pop-up shown before anything is deleted
export class ConfirmDialog {
    readonly dialog: Locator;
    readonly confirmButton: Locator;
    readonly cancelButton: Locator;

    constructor(page: Page) {
        this.dialog = page.getByRole('dialog');
        this.confirmButton = this.dialog.getByRole('button', { name: 'Yes, Delete' });
        this.cancelButton = this.dialog.getByRole('button', { name: 'No, Cancel' });
    }

    async confirm() {
        await this.confirmButton.click();
    }

    async cancel() {
        await this.cancelButton.click();
    }
}
