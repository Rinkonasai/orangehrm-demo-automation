import { type Locator, type Page } from '@playwright/test';
import { FormField } from '../components/FormField';

export class AddCandidatePage {
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly email: FormField;
    readonly resumeInput: Locator;
    readonly saveButton: Locator;

    constructor(private readonly page: Page) {
        this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
        this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
        this.email = new FormField(page, 'Email');
        this.resumeInput = page.locator('input[type="file"]');
        this.saveButton = page.getByRole('button', { name: 'Save' });
    }

    async goto() {
        await this.page.goto('/web/index.php/recruitment/addCandidate');
    }

    // Doesn't click Save, so a test can attach a CV first
    async fillCandidate(firstName: string, lastName: string, email: string) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.email.fill(email);
    }

    // The "Required" message under one name box, e.g. nameRequiredMessage('First Name')
    nameRequiredMessage(placeholder: string): Locator {
        return this.page
            .locator('.oxd-input-group')
            .filter({ has: this.page.getByPlaceholder(placeholder) })
            .last()
            .getByText('Required');
    }
}
