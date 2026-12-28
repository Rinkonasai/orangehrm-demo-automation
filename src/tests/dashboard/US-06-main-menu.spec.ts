import { test, expect } from '../../fixtures';
import { SideMenu } from '../../components/SideMenu';

test.slow(); // more time for every test in this file, including the fixtures

test('TC01-NAV-01_Side menu opens each module', { tag: ['@smoke', '@regression'] }, async ({ adminPage }) => {
    const sideMenu = new SideMenu(adminPage);

    await test.step('1. Open Admin from the side menu', async () => {
        await sideMenu.open('Admin');
        await expect(adminPage).toHaveURL(/viewSystemUsers/);
        await expect(adminPage.getByRole('banner').getByRole('heading', { name: 'Admin' })).toBeVisible();
    });

    await test.step('2. Open PIM from the side menu', async () => {
        await sideMenu.open('PIM');
        await expect(adminPage).toHaveURL(/viewEmployeeList/);
        await expect(adminPage.getByRole('banner').getByRole('heading', { name: 'PIM' })).toBeVisible();
    });

    await test.step('3. Open Leave from the side menu', async () => {
        await sideMenu.open('Leave');
        await expect(adminPage).toHaveURL(/viewLeaveList/);
        await expect(adminPage.getByRole('banner').getByRole('heading', { name: 'Leave' })).toBeVisible();
    });

    await test.step('4. Open Recruitment from the side menu', async () => {
        await sideMenu.open('Recruitment');
        await expect(adminPage).toHaveURL(/viewCandidates/);
        await expect(adminPage.getByRole('banner').getByRole('heading', { name: 'Recruitment' })).toBeVisible();
    });

    await test.step('5. Open My Info from the side menu', async () => {
        await sideMenu.open('My Info');
        await expect(adminPage).toHaveURL(/viewPersonalDetails/);
        await expect(adminPage.getByRole('banner').getByRole('heading', { name: 'PIM' })).toBeVisible(); // My Info belongs to the PIM module
    });

    await test.step('6. Open Directory from the side menu', async () => {
        await sideMenu.open('Directory');
        await expect(adminPage).toHaveURL(/viewDirectory/);
        await expect(adminPage.getByRole('banner').getByRole('heading', { name: 'Directory' })).toBeVisible();
    });
});

test('TC02-NAV-02_Menu search filters items', { tag: '@regression' }, async ({ adminPage }) => {
    const sideMenu = new SideMenu(adminPage);

    await test.step('1. Search the menu for "PIM"', async () => {
        await sideMenu.searchInput.fill('PIM');
    });

    await test.step('2. Check that only PIM is listed', async () => {
        await expect(sideMenu.items).toHaveText(['PIM']);
    });
});

test('TC03-NAV-03_Menu search with no matches', { tag: ['@regression', '@negative'] }, async ({ adminPage }) => {
    const sideMenu = new SideMenu(adminPage);

    await test.step('1. Check that the menu items have loaded', async () => {
        await expect(sideMenu.items).not.toHaveCount(0);
    });

    await test.step('2. Search the menu for a word with no matches', async () => {
        await sideMenu.searchInput.fill('zzzqqq');
    });

    await test.step('3. Check that no menu items are listed', async () => {
        await expect(sideMenu.items).toHaveCount(0);
    });
});
