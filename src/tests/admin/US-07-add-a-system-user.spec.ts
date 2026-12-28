import { test, expect } from '../../fixtures';
import { AddUserPage } from '../../pages/AddUserPage';
import { SystemUsersPage } from '../../pages/SystemUsersPage';

test.slow(); // more time for every test in this file, including the fixtures

test('TC01-ADM-01_Add a system user', { tag: ['@smoke', '@regression'] }, async ({ adminPage, employee }) => {
    const addUserPage = new AddUserPage(adminPage);
    const systemUsersPage = new SystemUsersPage(adminPage);

    await test.step('1. Open the Add User page', async () => {
        await addUserPage.goto();
    });

    await test.step('2. Fill in the user details and click Save', async () => {
        await addUserPage.addUser('ESS', 'Enabled', employee.firstName, employee.username, employee.password);
    });

    await test.step('3. Check that the user was saved', async () => {
        await expect(adminPage.getByText('Successfully Saved')).toBeVisible();
        await expect(adminPage).toHaveURL(/viewSystemUsers/);
    });

    await test.step('4. Open the System Users page', async () => {
        await systemUsersPage.goto();
    });

    await test.step('5. Search by the new username', async () => {
        await systemUsersPage.searchByUsername(employee.username);
    });

    await test.step("6. Check that the user is listed with the employee's name", async () => {
        await expect(systemUsersPage.row(employee.username)).toContainText(`${employee.firstName} ${employee.lastName}`);
    });
});

test('TC02-ADM-02_Required fields when adding a user', { tag: ['@regression', '@negative'] }, async ({ adminPage }) => {
    const addUserPage = new AddUserPage(adminPage);

    await test.step('1. Open the Add User page', async () => {
        await addUserPage.goto();
    });

    await test.step('2. Click Save without filling in anything', async () => {
        await addUserPage.saveButton.click();
    });

    await test.step('3. Check the message under every required field', async () => {
        await expect(addUserPage.userRole.message('Required')).toBeVisible();
        await expect(addUserPage.employeeName.message('Required')).toBeVisible();
        await expect(addUserPage.status.message('Required')).toBeVisible();
        await expect(addUserPage.username.message('Required')).toBeVisible();
        await expect(addUserPage.password.message('Required')).toBeVisible();
        await expect(addUserPage.confirmPassword.message('Passwords do not match')).toBeVisible();
    });
});

test('TC03-ADM-03_Passwords must match', { tag: ['@regression', '@negative'] }, async ({ adminPage }) => {
    const addUserPage = new AddUserPage(adminPage);

    await test.step('1. Open the Add User page', async () => {
        await addUserPage.goto();
    });

    await test.step('2. Enter two different passwords', async () => {
        await addUserPage.password.fill('Passw0rd!123');
        await addUserPage.confirmPassword.fill('Different!123');
    });

    await test.step('3. Click Save', async () => {
        await addUserPage.saveButton.click();
    });

    await test.step('4. Check that "Passwords do not match" is shown', async () => {
        await expect(addUserPage.confirmPassword.message('Passwords do not match')).toBeVisible();
    });

    await test.step('5. Check that the user was not saved', async () => {
        await expect(adminPage).toHaveURL('/web/index.php/admin/saveSystemUser');
    });
});

test('TC04-ADM-04_Username must be unique', { tag: ['@regression', '@negative'] }, async ({ adminPage }) => {
    const addUserPage = new AddUserPage(adminPage);

    await test.step('1. Open the Add User page', async () => {
        await addUserPage.goto();
    });

    await test.step('2. Enter the username "Admin"', async () => {
        await addUserPage.username.fill('Admin');
    });

    await test.step('3. Check that "Already exists" is shown under Username', async () => {
        await expect(addUserPage.username.message('Already exists')).toBeVisible();
    });
});

test('TC05-ADM-05_Employee must be chosen from suggestions', { tag: ['@regression', '@negative'] }, async ({ adminPage }) => {
    const addUserPage = new AddUserPage(adminPage);

    await test.step('1. Open the Add User page', async () => {
        await addUserPage.goto();
    });

    await test.step('2. Type an employee name without choosing a suggestion', async () => {
        await addUserPage.employeeName.fill('zzz no such employee');
    });

    await test.step('3. Click Save', async () => {
        await addUserPage.saveButton.click();
    });

    await test.step('4. Check that "Invalid" is shown under Employee Name', async () => {
        await expect(addUserPage.employeeName.message('Invalid')).toBeVisible();
    });

    await test.step('5. Check that the user was not saved', async () => {
        await expect(adminPage).toHaveURL('/web/index.php/admin/saveSystemUser');
    });
});
