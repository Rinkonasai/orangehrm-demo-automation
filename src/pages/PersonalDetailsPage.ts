import { type Locator, type Page } from '@playwright/test';
import { FormField } from '../components/FormField';

export class PersonalDetailsPage {
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly nationality: FormField;
    readonly maritalStatus: FormField;
    readonly saveButton: Locator;
    readonly jobLink: Locator;
    readonly profilePicture: Locator;

    constructor(private readonly page: Page) {
        this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
        this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
        this.nationality = new FormField(page, 'Nationality');
        this.maritalStatus = new FormField(page, 'Marital Status');
        this.saveButton = page.getByRole('button', { name: 'Save' }).first();
        this.jobLink = page.getByRole('link', { name: 'Job' });
        this.profilePicture = page.locator('.orangehrm-edit-employee-image');
    }

    nameHeading(fullName: string): Locator {
        return this.page.getByRole('heading', { name: fullName });
    }
}
