import { test, expect } from '../../fixtures';
import { AddUserPage } from '../../pages/AddUserPage';
import { SystemUsersPage } from '../../pages/SystemUsersPage';

test.slow(); // more time for every test in this file, including the fixtures

test('TC10-ADM-10_Edit a user status', { tag: '@regression' }, async ({ adminPage, employeeWithLogin }) => {
    const addUserPage = new AddUserPage(adminPage);
    const systemUsersPage = new SystemUsersPage(adminPage);

    await test.step('1. Open the System Users page', async () => {
        await systemUsersPage.goto();
    });

    await test.step('2. Search for the user', async () => {
        await systemUsersPage.searchByUsername(employeeWithLogin.username);
    });

    await test.step('3. Open the user for editing', async () => {
        await systemUsersPage.openEdit(employeeWithLogin.username);
        // The Edit User form has the same fields as Add User
        await expect(addUserPage.username.input).toHaveValue(employeeWithLogin.username);
    });

    await test.step('4. Change the status to Disabled', async () => {
        await addUserPage.status.select('Disabled');
    });

    await test.step('5. Click Save', async () => {
        await addUserPage.saveButton.click();
    });

    await test.step('6. Check that the change was saved', async () => {
        await expect(adminPage.getByText('Successfully Updated')).toBeVisible();
        await expect(adminPage).toHaveURL(/viewSystemUsers/);
    });

    await test.step('7. Search for the user again', async () => {
        await systemUsersPage.goto();
        await systemUsersPage.searchByUsername(employeeWithLogin.username);
    });

    await test.step('8. Check that the user is listed as Disabled', async () => {
        await expect(systemUsersPage.row(employeeWithLogin.username)).toContainText('Disabled');
    });
});

test('TC11-ADM-11_Delete a user', { tag: '@regression' }, async ({ adminPage, employeeWithLogin }) => {
    const systemUsersPage = new SystemUsersPage(adminPage);

    await test.step('1. Open the System Users page', async () => {
        await systemUsersPage.goto();
    });

    await test.step('2. Search for the user', async () => {
        await systemUsersPage.searchByUsername(employeeWithLogin.username);
    });

    await test.step('3. Delete the user and confirm', async () => {
        await systemUsersPage.openDelete(employeeWithLogin.username);
        await systemUsersPage.confirmDialog.confirm();
    });

    await test.step('4. Check that "Successfully Deleted" is shown', async () => {
        await expect(adminPage.getByText('Successfully Deleted')).toBeVisible();
    });

    await test.step('5. Search for the user again', async () => {
        await systemUsersPage.goto();
        await systemUsersPage.searchByUsername(employeeWithLogin.username);
    });

    await test.step('6. Check that "No Records Found" is shown', async () => {
        await expect(systemUsersPage.noRecordsFound).toBeVisible();
    });
});

test('TC12-ADM-12_Cancel a delete', { tag: '@regression' }, async ({ adminPage, employeeWithLogin }) => {
    const systemUsersPage = new SystemUsersPage(adminPage);

    await test.step('1. Open the System Users page', async () => {
        await systemUsersPage.goto();
    });

    await test.step('2. Search for the user', async () => {
        await systemUsersPage.searchByUsername(employeeWithLogin.username);
    });

    await test.step('3. Click the delete icon', async () => {
        await systemUsersPage.openDelete(employeeWithLogin.username);
    });

    await test.step('4. Click "No, Cancel"', async () => {
        await systemUsersPage.confirmDialog.cancel();
    });

    await test.step('5. Check that the user is still listed', async () => {
        await expect(systemUsersPage.confirmDialog.dialog).toBeHidden();
        await expect(systemUsersPage.row(employeeWithLogin.username)).toBeVisible();
    });
});
