import { test, expect } from '../../fixtures';
import { AddEntitlementPage } from '../../pages/AddEntitlementPage';
import { AssignLeavePage } from '../../pages/AssignLeavePage';
import { LeaveListPage } from '../../pages/LeaveListPage';

test.slow(); // more time for every test in this file, including the fixtures

test('TC05-LEAVE-05_Assigned leave appears in the list', { tag: '@regression' }, async ({ adminPage, employee }) => {
    const addEntitlementPage = new AddEntitlementPage(adminPage);
    const assignLeavePage = new AssignLeavePage(adminPage);
    const leaveListPage = new LeaveListPage(adminPage);
    const nextYear = new Date().getFullYear() + 1;
    const leaveDay = new Date(nextYear, 2, 1);
    while (leaveDay.getDay() !== 3) leaveDay.setDate(leaveDay.getDate() + 1); // first Wednesday of March, so always a working day
    const leaveDate = `${nextYear}-0${leaveDay.getDate()}-03`; // the demo uses yyyy-dd-mm

    await test.step('1. Give the employee 10 days of leave', async () => {
        await addEntitlementPage.goto();
        await addEntitlementPage.addEntitlement(employee.firstName, 'CAN - Vacation', nextYear, 10);
    });

    await test.step('2. Check that the leave days were saved', async () => {
        await expect(adminPage.getByText('Successfully Saved')).toBeVisible();
        await expect(adminPage).toHaveURL(/viewLeaveEntitlements/);
    });

    await test.step('3. Open the Assign Leave page', async () => {
        await assignLeavePage.goto();
    });

    await test.step('4. Fill in the leave details', async () => {
        await assignLeavePage.fillLeave(employee.firstName, 'CAN - Vacation', leaveDate, leaveDate);
    });

    await test.step('5. Click Assign', async () => {
        await assignLeavePage.assignButton.click();
    });

    await test.step('6. Check that the leave was saved', async () => {
        await expect(adminPage.getByText('Successfully Saved')).toBeVisible();
    });

    await test.step('7. Open the Leave List', async () => {
        await leaveListPage.goto();
    });

    await test.step('8. Filter by status, employee and date', async () => {
        await leaveListPage.status.select('Scheduled');
        await leaveListPage.employeeName.pickSuggestion(employee.firstName);
        await leaveListPage.fillDates(leaveDate, leaveDate);
    });

    await test.step('9. Click Search', async () => {
        await leaveListPage.searchButton.click();
    });

    await test.step('10. Check that the assigned leave is listed', async () => {
        await expect(leaveListPage.row(employee.firstName)).toContainText(leaveDate);
        await expect(leaveListPage.row(employee.firstName)).toContainText('CAN - Vacation');
        await expect(leaveListPage.row(employee.firstName)).toContainText('Scheduled');
    });
});

test('TC06-LEAVE-06_Filter by status', { tag: '@regression' }, async ({ adminPage }) => {
    const leaveListPage = new LeaveListPage(adminPage);

    await test.step('1. Open the Leave List', async () => {
        await leaveListPage.goto();
    });

    await test.step('2. Check that the status filter is "Pending Approval"', async () => {
        // "Pending Approval" is the filter's default status
        await expect(leaveListPage.status.group).toContainText('Pending Approval');
    });

    await test.step('3. Click Search', async () => {
        await leaveListPage.searchButton.click();
    });

    await test.step('4. Check that every result is "Pending Approval"', async () => {
        await expect(leaveListPage.rows.or(leaveListPage.noRecordsFound).first()).toBeVisible();
        await expect(leaveListPage.rows.filter({ hasNotText: 'Pending Approval' })).toHaveCount(0);
    });
});
