import { type Locator, type Page } from '@playwright/test';

// One form field, found by its label because OrangeHRM doesn't link labels to inputs.
// Use a regular expression when one label contains another, e.g. /^Password/ and 'Confirm Password'.
export class FormField {
    readonly group: Locator;
    readonly input: Locator;

    constructor(
        private readonly page: Page,
        label: string | RegExp,
    ) {
        this.group = page.locator('.oxd-input-group').filter({ hasText: label });
        this.input = this.group.locator('input');
    }

    async fill(value: string) {
        await this.input.fill(value);
    }

    // For the custom dropdowns, where selectOption() doesn't work
    async select(option: string) {
        await this.group.locator('.oxd-select-text').click();
        await this.page.getByRole('option', { name: option }).click();
    }

    // For "Type for hints..." fields: type, then choose the matching suggestion
    async pickSuggestion(name: string) {
        await this.input.fill(name);
        await this.page.getByRole('option', { name }).click();
    }

    // A validation message under this field, e.g. message('Required')
    message(text: string): Locator {
        return this.group.getByText(text);
    }
}
