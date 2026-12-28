import { test, expect } from '../../fixtures';
import { DirectoryPage } from '../../pages/DirectoryPage';

test.slow(); // more time for every test in this file, including the fixtures

test('TC01-DIR-01_Search the directory by name', { tag: '@regression' }, async ({ adminPage, employee }) => {
    const directoryPage = new DirectoryPage(adminPage);

    await test.step('1. Open the Directory', async () => {
        await directoryPage.goto();
    });

    await test.step("2. Search by the employee's name", async () => {
        await directoryPage.searchByName(employee.firstName);
    });

    await test.step('3. Check that only this employee is shown', async () => {
        await expect(adminPage.getByText('(1) Record Found')).toBeVisible();
        await expect(directoryPage.cards).toContainText(`${employee.firstName} ${employee.lastName}`);
    });
});

test('TC02-DIR-02_Reset the directory search', { tag: '@regression' }, async ({ adminPage, employee }) => {
    const directoryPage = new DirectoryPage(adminPage);

    await test.step('1. Open the Directory', async () => {
        await directoryPage.goto();
    });

    await test.step("2. Search by the employee's name", async () => {
        await directoryPage.searchByName(employee.firstName);
        await expect(adminPage.getByText('(1) Record Found')).toBeVisible();
    });

    await test.step('3. Click Reset', async () => {
        await directoryPage.resetButton.click();
    });

    await test.step('4. Check that the search is cleared and all employees are shown', async () => {
        await expect(adminPage.getByText('Records Found')).toBeVisible();
        await expect(directoryPage.employeeName.input).toHaveValue('');
        await expect(directoryPage.cards.nth(1)).toBeVisible();
    });
});
