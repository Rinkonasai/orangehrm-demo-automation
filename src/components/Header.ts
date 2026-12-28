import { type Locator, type Page } from '@playwright/test';

export class Header {
    readonly userMenu: Locator;
    readonly logoutItem: Locator;

    constructor(page: Page) {
        this.userMenu = page.getByRole('banner').getByRole('img', { name: 'profile picture' });
        this.logoutItem = page.getByRole('menuitem', { name: 'Logout' });
    }

    async logout() {
        await this.userMenu.click();
        await this.logoutItem.click();
    }
}
