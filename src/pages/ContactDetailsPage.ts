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
        this.saveButton = page.getByRole('button', { name: 'Save' }).first(); // custom fields on the shared demo can add a second Save
    }

    // Opens the tab from an employee's profile, because its URL contains the employee's number
    async open() {
        const contactDetails = this.page.waitForResponse(/contact-details/);
        await this.contactDetailsLink.click();
        await contactDetails; // the form is filled from this response, so typing earlier would be lost
        await expect(this.page.locator('.oxd-form-loader')).toBeHidden();
    }
}
