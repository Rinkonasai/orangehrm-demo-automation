import { test, expect } from '../../fixtures';
import { EmployeeListPage } from '../../pages/EmployeeListPage';

test.slow(); // more time for every test in this file, including the fixtures

test('TC12-PIM-12_Delete an employee', { tag: '@regression' }, async ({ adminPage, employee }) => {
    const employeeListPage = new EmployeeListPage(adminPage);

    await test.step('1. Open the Employee List', async () => {
        await employeeListPage.goto();
    });

    await test.step('2. Search for the employee, delete them and confirm', async () => {
        await employeeListPage.deleteEmployee(employee.employeeId);
    });

    await test.step('3. Check that "Successfully Deleted" is shown', async () => {
        await expect(adminPage.getByText('Successfully Deleted')).toBeVisible();
    });

    await test.step('4. Search for the employee again', async () => {
        await employeeListPage.goto();
        await employeeListPage.searchById(employee.employeeId);
    });

    await test.step('5. Check that "No Records Found" is shown', async () => {
        await expect(employeeListPage.noRecordsFound).toBeVisible();
    });
});
