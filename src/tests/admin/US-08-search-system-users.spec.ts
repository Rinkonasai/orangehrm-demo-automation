import { test, expect } from '../../fixtures';
import { SystemUsersPage } from '../../pages/SystemUsersPage';

test.slow(); // more time for every test in this file, including the fixtures

test('TC06-ADM-06_Search by username', { tag: '@regression' }, async ({ adminPage }) => {
    const systemUsersPage = new SystemUsersPage(adminPage);

    await test.step('1. Open the System Users page', async () => {
        await systemUsersPage.goto();
    });

    await test.step('2. Search by the username "Admin"', async () => {
        const response = adminPage.waitForResponse(/api\/v2\/admin\/users\?/);
        await systemUsersPage.searchByUsername('Admin');
        await response; // checking earlier would read the unfiltered list
    });

    await test.step('3. Check that every result contains "Admin"', async () => {
        await expect(systemUsersPage.rows.first()).toBeVisible();
        await expect(systemUsersPage.rows.filter({ hasNotText: 'Admin' })).toHaveCount(0);
    });

    await test.step('4. Check that the record count matches the rows', async () => {
        await expect(adminPage.getByText(`(${await systemUsersPage.rows.count()}) Record`)).toBeVisible();
    });
});

test('TC07-ADM-07_Search by user role', { tag: '@regression' }, async ({ adminPage }) => {
    const systemUsersPage = new SystemUsersPage(adminPage);

    await test.step('1. Open the System Users page', async () => {
        await systemUsersPage.goto();
    });

    await test.step('2. Choose the user role "Admin"', async () => {
        await systemUsersPage.userRole.select('Admin');
    });

    await test.step('3. Click Search', async () => {
        const response = adminPage.waitForResponse(/api\/v2\/admin\/users\?/);
        await systemUsersPage.searchButton.click();
        await response; // checking earlier would read the unfiltered list
    });

    await test.step('4. Check that every result has the role "Admin"', async () => {
        await expect(systemUsersPage.rows.first()).toBeVisible();
        await expect(systemUsersPage.rows.filter({ hasNot: adminPage.getByRole('cell', { name: 'Admin', exact: true }) })).toHaveCount(0);
    });
});

test('TC08-ADM-08_Search with no matches', { tag: ['@regression', '@negative'] }, async ({ adminPage }) => {
    const systemUsersPage = new SystemUsersPage(adminPage);

    await test.step('1. Open the System Users page', async () => {
        await systemUsersPage.goto();
    });

    await test.step('2. Search by a username that does not exist', async () => {
        await systemUsersPage.searchByUsername('zzz_no_such_user');
    });

    await test.step('3. Check that "No Records Found" is shown', async () => {
        await expect(systemUsersPage.noRecordsFound).toBeVisible();
    });
});

test('TC09-ADM-09_Reset clears the filters', { tag: '@regression' }, async ({ adminPage }) => {
    const systemUsersPage = new SystemUsersPage(adminPage);

    await test.step('1. Open the System Users page', async () => {
        await systemUsersPage.goto();
    });

    await test.step('2. Search with a role and a username that does not exist', async () => {
        await systemUsersPage.userRole.select('Admin');
        await systemUsersPage.searchByUsername('zzz_no_such_user');
    });

    await test.step('3. Check that "No Records Found" is shown', async () => {
        await expect(systemUsersPage.noRecordsFound).toBeVisible();
    });

    await test.step('4. Click Reset', async () => {
        await systemUsersPage.resetButton.click();
    });

    await test.step('5. Check that the filters are cleared', async () => {
        await expect(systemUsersPage.username.input).toHaveValue('');
        await expect(systemUsersPage.userRole.group).toContainText('-- Select --');
    });

    await test.step('6. Check that the full list is shown again', async () => {
        await expect(systemUsersPage.row('Admin').first()).toBeVisible();
    });
});
