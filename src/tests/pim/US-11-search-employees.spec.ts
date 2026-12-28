import { test, expect } from '../../fixtures';
import { EmployeeListPage } from '../../pages/EmployeeListPage';

test.slow(); // more time for every test in this file, including the fixtures

test('TC06-PIM-06_Search by employee name', { tag: ['@smoke', '@regression'] }, async ({ adminPage, employee }) => {
    const employeeListPage = new EmployeeListPage(adminPage);

    await test.step('1. Open the Employee List', async () => {
        await employeeListPage.goto();
    });

    await test.step("2. Search by the employee's name", async () => {
        await employeeListPage.searchByName(employee.firstName);
    });

    await test.step('3. Check that only this employee is listed', async () => {
        await expect(adminPage.getByText('(1) Record Found')).toBeVisible();
        await expect(employeeListPage.row(employee.firstName)).toBeVisible();
    });
});

test('TC07-PIM-07_Search by Employee Id', { tag: '@regression' }, async ({ adminPage, employee }) => {
    const employeeListPage = new EmployeeListPage(adminPage);

    await test.step('1. Open the Employee List', async () => {
        await employeeListPage.goto();
    });

    await test.step('2. Search by the Employee Id', async () => {
        await employeeListPage.searchById(employee.employeeId);
    });

    await test.step('3. Check that only this employee is listed', async () => {
        await expect(adminPage.getByText('(1) Record Found')).toBeVisible();
        await expect(employeeListPage.row(employee.employeeId)).toBeVisible();
    });
});

test('TC08-PIM-08_Search with no matches', { tag: ['@regression', '@negative'] }, async ({ adminPage }) => {
    const employeeListPage = new EmployeeListPage(adminPage);

    await test.step('1. Open the Employee List', async () => {
        await employeeListPage.goto();
    });

    await test.step('2. Search by an Employee Id that does not exist', async () => {
        await employeeListPage.searchById('zzzqqq');
    });

    await test.step('3. Check that "No Records Found" is shown', async () => {
        await expect(employeeListPage.noRecordsFound).toBeVisible();
    });
});
