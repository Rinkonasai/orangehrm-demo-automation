import { test, expect } from '@playwright/test';
import { admin } from '../../config/credentials';
import { LoginPage } from '../../pages/LoginPage';

test('TC01-AUTH-01_Login with valid credentials', { tag: ['@smoke', '@regression'] }, async ({ page }) => {
    test.slow();
    const loginPage = new LoginPage(page);

    await test.step('1. Open the login page', async () => {
        await loginPage.goto();
        await expect(page).toHaveTitle(/OrangeHRM/);
    });

    await test.step('2. Log in with the Admin username and password', async () => {
        await loginPage.login(admin.username, admin.password);
    });

    await test.step('3. Check that the Dashboard is shown', async () => {
        await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    });
});

test('TC02-AUTH-02_Login with a wrong password', { tag: ['@regression', '@negative'] }, async ({ page }) => {
    test.slow();
    const loginPage = new LoginPage(page);

    await test.step('1. Open the login page', async () => {
        await loginPage.goto();
        await expect(page).toHaveTitle(/OrangeHRM/);
    });

    await test.step('2. Log in with a wrong password', async () => {
        await loginPage.login(admin.username, 'wrongpassword');
    });

    await test.step('3. Check that "Invalid credentials" is shown', async () => {
        await expect(loginPage.errorAlert).toHaveText('Invalid credentials');
    });

    await test.step('4. Check that the login page is still open', async () => {
        await expect(page).toHaveURL('/web/index.php/auth/login');
    });
});

test('TC03-AUTH-03_Login with an unknown username', { tag: ['@regression', '@negative'] }, async ({ page }) => {
    test.slow();
    const loginPage = new LoginPage(page);

    await test.step('1. Open the login page', async () => {
        await loginPage.goto();
        await expect(page).toHaveTitle(/OrangeHRM/);
    });

    await test.step('2. Log in with an unknown username', async () => {
        await loginPage.login('unknown_qa_user', 'wrongpassword');
    });

    await test.step('3. Check that "Invalid credentials" is shown', async () => {
        await expect(loginPage.errorAlert).toHaveText('Invalid credentials');
    });

    await test.step('4. Check that the login page is still open', async () => {
        await expect(page).toHaveURL('/web/index.php/auth/login');
    });
});

test('TC04-AUTH-04_Login with empty fields', { tag: ['@regression', '@negative'] }, async ({ page }) => {
    test.slow();
    const loginPage = new LoginPage(page);

    await test.step('1. Open the login page', async () => {
        await loginPage.goto();
        await expect(page).toHaveTitle(/OrangeHRM/);
    });

    await test.step('2. Click Login without filling in anything', async () => {
        await loginPage.loginButton.click();
    });

    await test.step('3. Check that "Required" is shown under Username and Password', async () => {
        await expect(loginPage.requiredMessage('Username')).toBeVisible();
        await expect(loginPage.requiredMessage('Password')).toBeVisible();
    });

    await test.step('4. Check that the login page is still open', async () => {
        await expect(page).toHaveURL('/web/index.php/auth/login');
    });
});

test('TC05-AUTH-05_Login with only a username', { tag: ['@regression', '@negative'] }, async ({ page }) => {
    test.slow();
    const loginPage = new LoginPage(page);

    await test.step('1. Open the login page', async () => {
        await loginPage.goto();
        await expect(page).toHaveTitle(/OrangeHRM/);
    });

    await test.step('2. Enter only the username', async () => {
        await loginPage.usernameInput.fill(admin.username);
    });

    await test.step('3. Click Login', async () => {
        await loginPage.loginButton.click();
    });

    await test.step('4. Check that "Required" is shown only under Password', async () => {
        await expect(loginPage.requiredMessage('Password')).toBeVisible();
        await expect(loginPage.requiredMessage('Username')).toBeHidden();
    });

    await test.step('5. Check that the login page is still open', async () => {
        await expect(page).toHaveURL('/web/index.php/auth/login');
    });
});

test('TC06-AUTH-06_Password is masked', { tag: '@regression' }, async ({ page }) => {
    test.slow();
    const loginPage = new LoginPage(page);

    await test.step('1. Open the login page', async () => {
        await loginPage.goto();
        await expect(page).toHaveTitle(/OrangeHRM/);
    });

    await test.step('2. Enter a password', async () => {
        await loginPage.passwordInput.fill(admin.password);
    });

    await test.step('3. Check that the password is hidden', async () => {
        await expect(loginPage.passwordInput).toHaveValue(admin.password);
        await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    });
});
