import { test, expect } from '../../fixtures';
import { AddEmployeePage } from '../../pages/AddEmployeePage';
import { PersonalDetailsPage } from '../../pages/PersonalDetailsPage';
import { SystemUsersPage } from '../../pages/SystemUsersPage';

test.slow(); // more time for every test in this file, including the fixtures

test('TC01-PIM-01_Add an employee', { tag: ['@smoke', '@regression'] }, async ({ adminPage, newEmployee }) => {
    const addEmployeePage = new AddEmployeePage(adminPage);
    const personalDetailsPage = new PersonalDetailsPage(adminPage);

    await test.step('1. Open the Add Employee page', async () => {
        await addEmployeePage.goto();
    });

    await test.step('2. Fill in the employee details and click Save', async () => {
        await addEmployeePage.addEmployee(newEmployee.firstName, newEmployee.lastName, newEmployee.employeeId);
    });

    await test.step('3. Check that the employee was saved', async () => {
        await expect(adminPage.getByText('Successfully Saved')).toBeVisible();
        await expect(adminPage).toHaveURL(/viewPersonalDetails/);
    });

    await test.step("4. Check that Personal Details shows the employee's name", async () => {
        await expect(personalDetailsPage.nameHeading(`${newEmployee.firstName} ${newEmployee.lastName}`)).toBeVisible();
        await expect(personalDetailsPage.firstNameInput).toHaveValue(newEmployee.firstName);
        await expect(personalDetailsPage.lastNameInput).toHaveValue(newEmployee.lastName);
    });
});

test('TC02-PIM-02_First and last name are required', { tag: ['@regression', '@negative'] }, async ({ adminPage }) => {
    const addEmployeePage = new AddEmployeePage(adminPage);

    await test.step('1. Open the Add Employee page', async () => {
        await addEmployeePage.goto();
    });

    await test.step('2. Click Save without a name', async () => {
        await addEmployeePage.saveButton.click();
    });

    await test.step('3. Check that "Required" is shown under First Name and Last Name', async () => {
        await expect(addEmployeePage.nameRequiredMessage('First Name')).toBeVisible();
        await expect(addEmployeePage.nameRequiredMessage('Last Name')).toBeVisible();
    });
});

test('TC03-PIM-03_Employee Id is filled in automatically', { tag: '@regression' }, async ({ adminPage }) => {
    const addEmployeePage = new AddEmployeePage(adminPage);

    await test.step('1. Open the Add Employee page', async () => {
        await addEmployeePage.goto();
    });

    await test.step('2. Check that Employee Id already has a value', async () => {
        await expect(addEmployeePage.employeeId.input).toHaveValue(/\d+/);
    });
});

test('TC04-PIM-04_Add an employee with login details', { tag: '@regression' }, async ({ adminPage, newEmployee }) => {
    const addEmployeePage = new AddEmployeePage(adminPage);
    const systemUsersPage = new SystemUsersPage(adminPage);

    await test.step('1. Open the Add Employee page', async () => {
        await addEmployeePage.goto();
    });

    await test.step('2. Fill in the employee and login details and click Save', async () => {
        await addEmployeePage.addEmployeeWithLogin(
            newEmployee.firstName,
            newEmployee.lastName,
            newEmployee.employeeId,
            newEmployee.username,
            newEmployee.password,
        );
    });

    await test.step('3. Check that the employee was saved', async () => {
        await expect(adminPage.getByText('Successfully Saved')).toBeVisible();
        await expect(adminPage).toHaveURL(/viewPersonalDetails/);
    });

    await test.step('4. Search for the new username in System Users', async () => {
        await systemUsersPage.goto();
        await systemUsersPage.searchByUsername(newEmployee.username);
    });

    await test.step("5. Check that the user is listed with the employee's name", async () => {
        await expect(systemUsersPage.row(newEmployee.username)).toContainText(`${newEmployee.firstName} ${newEmployee.lastName}`);
    });
});

test('TC05-PIM-05_Employee Id must be unique', { tag: ['@regression', '@negative'] }, async ({ adminPage, employee }) => {
    const addEmployeePage = new AddEmployeePage(adminPage);

    await test.step('1. Open the Add Employee page', async () => {
        await addEmployeePage.goto();
    });

    await test.step('2. Enter an Employee Id that is already used', async () => {
        await addEmployeePage.employeeId.fill(employee.employeeId);
    });

    await test.step('3. Check that "Employee Id already exists" is shown', async () => {
        await expect(addEmployeePage.employeeId.message('Employee Id already exists')).toBeVisible();
    });
});
