import { test, expect } from '@playwright/test';
import { admin } from '../../config/credentials';
import { Header } from '../../components/Header';
import { LoginPage } from '../../pages/LoginPage';

test('TC07-AUTH-07_Logout', { tag: ['@smoke', '@regression'] }, async ({ page }) => {
    test.slow();
    const loginPage = new LoginPage(page);
    const header = new Header(page);

    await test.step('1. Open the login page', async () => {
        await loginPage.goto();
        await expect(page).toHaveTitle(/OrangeHRM/);
    });

    await test.step('2. Log in as Admin', async () => {
        await loginPage.login(admin.username, admin.password);
        await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    });

    await test.step('3. Log out', async () => {
        await header.logout();
    });

    await test.step('4. Check that the login page is shown', async () => {
        await expect(loginPage.heading).toBeVisible();
        await expect(page).toHaveURL('/web/index.php/auth/login');
    });
});

test('TC08-AUTH-08_Back button after logout does not restore the session', { tag: ['@regression', '@negative'] }, async ({ page }) => {
    test.slow();
    const loginPage = new LoginPage(page);
    const header = new Header(page);

    await test.step('1. Open the login page', async () => {
        await loginPage.goto();
        await expect(page).toHaveTitle(/OrangeHRM/);
    });

    await test.step('2. Log in as Admin', async () => {
        await loginPage.login(admin.username, admin.password);
        await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    });

    await test.step('3. Log out', async () => {
        await header.logout();
        await expect(loginPage.heading).toBeVisible();
    });

    await test.step("4. Press the browser's Back button", async () => {
        await page.goBack();
    });

    await test.step('5. Check that the user is still logged out', async () => {
        await expect(loginPage.heading).toBeVisible();
        await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeHidden();
        await expect(page).toHaveURL('/web/index.php/auth/login');
    });
});
