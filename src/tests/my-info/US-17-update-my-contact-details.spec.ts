import { test, expect } from '../../fixtures';
import { SideMenu } from '../../components/SideMenu';
import { ContactDetailsPage } from '../../pages/ContactDetailsPage';
import { LoginPage } from '../../pages/LoginPage';

test.slow(); // more time for every test in this file, including the fixtures

test('TC01-MYINFO-01_Update contact details', { tag: '@regression' }, async ({ employeeWithLogin, browser }) => {
    // The new employee uses a separate browser session
    const employeeContext = await browser.newContext();
    const employeePage = await employeeContext.newPage();
    const employeeLoginPage = new LoginPage(employeePage);
    const employeeSideMenu = new SideMenu(employeePage);
    const contactDetailsPage = new ContactDetailsPage(employeePage);

    await test.step('1. Log in as the new employee', async () => {
        await employeeLoginPage.goto();
        await employeeLoginPage.login(employeeWithLogin.username, employeeWithLogin.password);
        await expect(employeePage.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    });

    await test.step('2. Open My Info and go to Contact Details', async () => {
        await employeeSideMenu.open('My Info');
        await contactDetailsPage.open();
    });

    await test.step('3. Enter the street, city and mobile number', async () => {
        await contactDetailsPage.street1.fill('123 Test Street');
        await contactDetailsPage.city.fill('Manila');
        await contactDetailsPage.mobile.fill('09171234567');
    });

    await test.step('4. Click Save', async () => {
        await contactDetailsPage.saveButton.click();
    });

    await test.step('5. Check that "Successfully Updated" is shown', async () => {
        await expect(employeePage.getByText('Successfully Updated')).toBeVisible();
    });

    await test.step('6. Reload the page', async () => {
        await employeePage.reload();
    });

    await test.step('7. Check that the new contact details were kept', async () => {
        await expect(contactDetailsPage.street1.input).toHaveValue('123 Test Street');
        await expect(contactDetailsPage.city.input).toHaveValue('Manila');
        await expect(contactDetailsPage.mobile.input).toHaveValue('09171234567');
    });

    await test.step("8. Close the employee's browser session", async () => {
        await employeeContext.close();
    });
});

test('TC02-MYINFO-02_Work email must be valid', { tag: ['@regression', '@negative'] }, async ({ employeeWithLogin, browser }) => {
    // The new employee uses a separate browser session
    const employeeContext = await browser.newContext();
    const employeePage = await employeeContext.newPage();
    const employeeLoginPage = new LoginPage(employeePage);
    const employeeSideMenu = new SideMenu(employeePage);
    const contactDetailsPage = new ContactDetailsPage(employeePage);

    await test.step('1. Log in as the new employee', async () => {
        await employeeLoginPage.goto();
        await employeeLoginPage.login(employeeWithLogin.username, employeeWithLogin.password);
        await expect(employeePage.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    });

    await test.step('2. Open My Info and go to Contact Details', async () => {
        await employeeSideMenu.open('My Info');
        await contactDetailsPage.open();
    });

    await test.step('3. Enter an invalid work email', async () => {
        await contactDetailsPage.workEmail.fill('abc');
    });

    await test.step('4. Click Save', async () => {
        await contactDetailsPage.saveButton.click();
    });

    await test.step('5. Check that the expected email format is shown under Work Email', async () => {
        await expect(contactDetailsPage.workEmail.message('Expected format: admin@example.com')).toBeVisible();
    });

    await test.step("6. Close the employee's browser session", async () => {
        await employeeContext.close();
    });
});
