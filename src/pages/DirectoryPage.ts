import { expect, type Locator, type Page } from '@playwright/test';
import { FormField } from '../components/FormField';

export class DirectoryPage {
    readonly employeeName: FormField;
    readonly searchButton: Locator;
    readonly resetButton: Locator;
    readonly recordsFound: Locator;
    readonly cards: Locator;

    constructor(private readonly page: Page) {
        this.employeeName = new FormField(page, 'Employee Name');
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.resetButton = page.getByRole('button', { name: 'Reset' });
        this.recordsFound = page.getByText(/\(\d+\) Records? Found/);
        this.cards = page.locator('.orangehrm-directory-card');
    }

    async goto() {
        await this.page.goto('/web/index.php/directory/viewDirectory');
        // Searching before the full list has loaded would lose the search results
        await expect(this.recordsFound).toBeVisible();
    }

    async searchByName(name: string) {
        await this.employeeName.pickSuggestion(name);
        await this.searchButton.click();
    }
}
