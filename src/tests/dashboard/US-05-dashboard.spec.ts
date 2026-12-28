import { test, expect } from '../../fixtures';

test.slow(); // more time for every test in this file, including the fixtures

test('TC01-DASH-01_Dashboard widgets load', { tag: '@regression' }, async ({ adminPage }) => {
    await test.step('1. Check that the "Time at Work" widget is shown', async () => {
        await expect(adminPage.getByText('Time at Work', { exact: true })).toBeVisible();
    });

    await test.step('2. Check that the "My Actions" widget is shown', async () => {
        await expect(adminPage.getByText('My Actions', { exact: true })).toBeVisible();
    });

    await test.step('3. Check that the "Quick Launch" widget is shown', async () => {
        await expect(adminPage.getByText('Quick Launch', { exact: true })).toBeVisible();
    });
});

test('TC02-DASH-02_Quick Launch shortcut opens its page', { tag: '@regression' }, async ({ adminPage }) => {
    await test.step('1. Click Assign Leave in Quick Launch', async () => {
        await adminPage.getByRole('button', { name: 'Assign Leave' }).click();
    });

    await test.step('2. Check that the Assign Leave page is shown', async () => {
        await expect(adminPage.getByRole('heading', { name: 'Assign Leave' })).toBeVisible();
        await expect(adminPage).toHaveURL('/web/index.php/leave/assignLeave');
    });
});
