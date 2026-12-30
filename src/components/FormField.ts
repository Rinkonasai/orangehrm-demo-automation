import { type Locator, type Page } from '@playwright/test';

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

    async select(option: string) {
        await this.group.locator('.oxd-select-text').click();
        await this.page.getByRole('option', { name: option }).click();
    }

    async pickSuggestion(name: string) {
        await this.input.fill(name);
        await this.page.getByRole('option', { name }).click();
    }

    message(text: string): Locator {
        return this.group.getByText(text);
    }
}
