import { expect, type Locator, type Page } from '@playwright/test';
import { FormField } from '../components/FormField';

export class ContactDetailsPage {
    readonly contactDetailsLink: Locator;
    readonly street1: FormField;
    readonly city: FormField;
    readonly mobile: FormField;
    readonly workEmail: FormField;
    readonly saveButton: Locator;

    constructor(private readonly page: Page) {
        this.contactDetailsLink = page.getByRole('link', { name: 'Contact Details' });
        this.street1 = new FormField(page, 'Street 1');
        this.city = new FormField(page, 'City');
        this.mobile = new FormField(page, 'Mobile');
        this.workEmail = new FormField(page, 'Work Email');
        this.saveButton = page.getByRole('button', { name: 'Save' }).first();
    }

    async open() {
        const contactDetails = this.page.waitForResponse(/contact-details/);
        await this.contactDetailsLink.click();
        await contactDetails;
        await expect(this.page.locator('.oxd-form-loader')).toBeHidden();
    }
}
