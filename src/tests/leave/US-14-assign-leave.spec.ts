import { test, expect } from '../../fixtures';
import { AddEntitlementPage } from '../../pages/AddEntitlementPage';
import { AssignLeavePage } from '../../pages/AssignLeavePage';

test.slow(); // more time for every test in this file, including the fixtures

test('TC01-LEAVE-01_Assign leave with enough balance', { tag: ['@smoke', '@regression'] }, async ({ adminPage, employee }) => {
    const addEntitlementPage = new AddEntitlementPage(adminPage);
    const assignLeavePage = new AssignLeavePage(adminPage);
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

    await test.step('5. Check that the leave balance is 10 days', async () => {
        await expect(assignLeavePage.leaveBalance.group).toContainText('10.00');
    });

    await test.step('6. Click Assign', async () => {
        await assignLeavePage.assignButton.click();
    });

    await test.step('7. Check that the leave was saved', async () => {
        await expect(adminPage.getByText('Successfully Saved')).toBeVisible();
    });
});

test('TC02-LEAVE-02_Assign leave without enough balance', { tag: ['@regression', '@negative'] }, async ({ adminPage, employee }) => {
    const assignLeavePage = new AssignLeavePage(adminPage);
    const nextYear = new Date().getFullYear() + 1;
    const leaveDay = new Date(nextYear, 2, 1);
    while (leaveDay.getDay() !== 3) leaveDay.setDate(leaveDay.getDate() + 1); // first Wednesday of March, so always a working day
    const leaveDate = `${nextYear}-0${leaveDay.getDate()}-03`; // the demo uses yyyy-dd-mm

    await test.step('1. Open the Assign Leave page', async () => {
        await assignLeavePage.goto();
    });

    await test.step('2. Fill in the leave details', async () => {
        await assignLeavePage.fillLeave(employee.firstName, 'CAN - Vacation', leaveDate, leaveDate);
    });

    await test.step('3. Click Assign', async () => {
        await assignLeavePage.assignButton.click();
    });

    await test.step('4. Check that the insufficient balance message is shown', async () => {
        await expect(assignLeavePage.dialog).toContainText('Employee does not have sufficient leave balance');
    });

    await test.step('5. Click Cancel', async () => {
        await assignLeavePage.dialog.getByRole('button', { name: 'Cancel' }).click();
    });

    await test.step('6. Check that the message is closed', async () => {
        await expect(assignLeavePage.dialog).toBeHidden();
    });
});

test('TC03-LEAVE-03_Required fields when assigning leave', { tag: ['@regression', '@negative'] }, async ({ adminPage }) => {
    const assignLeavePage = new AssignLeavePage(adminPage);

    await test.step('1. Open the Assign Leave page', async () => {
        await assignLeavePage.goto();
    });

    await test.step('2. Click Assign without filling in anything', async () => {
        await assignLeavePage.assignButton.click();
    });

    await test.step('3. Check that "Required" is shown under every required field', async () => {
        await expect(assignLeavePage.employeeName.message('Required')).toBeVisible();
        await expect(assignLeavePage.leaveType.message('Required')).toBeVisible();
        await expect(assignLeavePage.fromDate.message('Required')).toBeVisible();
        await expect(assignLeavePage.toDate.message('Required')).toBeVisible();
    });
});

test('TC04-LEAVE-04_To Date before From Date', { tag: ['@regression', '@negative'] }, async ({ adminPage }) => {
    const assignLeavePage = new AssignLeavePage(adminPage);
    const nextYear = new Date().getFullYear() + 1;

    await test.step('1. Open the Assign Leave page', async () => {
        await assignLeavePage.goto();
    });

    await test.step('2. Enter a To Date before the From Date', async () => {
        await assignLeavePage.fillDates(`${nextYear}-20-07`, `${nextYear}-15-07`); // the demo uses yyyy-dd-mm
    });

    await test.step('3. Check that the date error is shown under To Date', async () => {
        await expect(assignLeavePage.toDate.message('To date should be after from date')).toBeVisible();
    });
});
