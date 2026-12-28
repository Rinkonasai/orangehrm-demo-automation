import { expect, type Locator, type Page } from '@playwright/test';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { FormField } from '../components/FormField';

export class CandidatesPage {
    readonly candidateName: FormField;
    readonly searchButton: Locator;
    readonly recordsFound: Locator;
    readonly noRecordsFound: Locator;
    readonly confirmDialog: ConfirmDialog;

    constructor(private readonly page: Page) {
        this.candidateName = new FormField(page, 'Candidate Name');
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.recordsFound = page.getByText(/\(\d+\) Records? Found/);
        this.noRecordsFound = page.locator('.orangehrm-paper-container').getByText('No Records Found');
        this.confirmDialog = new ConfirmDialog(page);
    }

    async goto() {
        await this.page.goto('/web/index.php/recruitment/viewCandidates');
        // Searching before the full list has loaded would lose the search results
        await expect(this.recordsFound).toBeVisible();
    }

    async searchByName(name: string) {
        await this.candidateName.pickSuggestion(name);
        await this.searchButton.click();
    }

    async deleteCandidate(name: string) {
        await this.searchByName(name);
        await this.row(name).locator('.bi-trash').click();
        await this.confirmDialog.confirm();
    }

    row(text: string): Locator {
        return this.page.getByRole('row').filter({ hasText: text });
    }
}
