import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('TC13-AUTH-13_Protected page redirects to login', { tag: ['@smoke', '@regression', '@negative'] }, async ({ page }) => {
    test.slow();
    const loginPage = new LoginPage(page);

    await test.step('1. Open the Dashboard without logging in', async () => {
        await page.goto('/web/index.php/dashboard/index');
    });

    await test.step('2. Check that the login page is shown', async () => {
        await expect(loginPage.heading).toBeVisible();
        await expect(page).toHaveURL('/web/index.php/auth/login');
    });
});

test('TC14-AUTH-14_Other module pages redirect to login', { tag: ['@regression', '@negative'] }, async ({ page }) => {
    test.slow();
    const loginPage = new LoginPage(page);

    await test.step('1. Open the Employee List without logging in', async () => {
        await page.goto('/web/index.php/pim/viewEmployeeList');
    });

    await test.step('2. Check that the login page is shown', async () => {
        await expect(loginPage.heading).toBeVisible();
        await expect(page).toHaveURL('/web/index.php/auth/login');
    });
});
