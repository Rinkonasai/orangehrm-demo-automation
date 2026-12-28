import { type Locator, type Page } from '@playwright/test';

export class SideMenu {
    readonly menu: Locator;
    readonly searchInput: Locator;
    readonly items: Locator;

    constructor(page: Page) {
        this.menu = page.getByRole('navigation', { name: 'Sidepanel' });
        this.searchInput = this.menu.getByRole('textbox', { name: 'Search' });
        this.items = this.menu.getByRole('listitem');
    }

    async open(moduleName: string) {
        await this.menu.getByRole('link', { name: moduleName }).click();
    }
}
