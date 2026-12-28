import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ResetPasswordPage } from '../../pages/ResetPasswordPage';

test('TC09-AUTH-09_Open the reset password page', { tag: '@regression' }, async ({ page }) => {
    test.slow();
    const loginPage = new LoginPage(page);
    const resetPasswordPage = new ResetPasswordPage(page);

    await test.step('1. Open the login page', async () => {
        await loginPage.goto();
        await expect(page).toHaveTitle(/OrangeHRM/);
    });

    await test.step('2. Click "Forgot your password?"', async () => {
        await loginPage.forgotPasswordText.click();
    });

    await test.step('3. Check that the Reset Password page is shown', async () => {
        await expect(resetPasswordPage.heading).toBeVisible();
        await expect(resetPasswordPage.username.input).toBeVisible();
        await expect(resetPasswordPage.cancelButton).toBeVisible();
        await expect(resetPasswordPage.resetPasswordButton).toBeVisible();
        await expect(page).toHaveURL('/web/index.php/auth/requestPasswordResetCode');
    });
});

test('TC10-AUTH-10_Cancel returns to login', { tag: '@regression' }, async ({ page }) => {
    test.slow();
    const loginPage = new LoginPage(page);
    const resetPasswordPage = new ResetPasswordPage(page);

    await test.step('1. Open the Reset Password page', async () => {
        await resetPasswordPage.goto();
    });

    await test.step('2. Click Cancel', async () => {
        await resetPasswordPage.cancelButton.click();
    });

    await test.step('3. Check that the login page is shown', async () => {
        await expect(loginPage.heading).toBeVisible();
        await expect(page).toHaveURL('/web/index.php/auth/login');
    });
});

test('TC11-AUTH-11_Reset requires a username', { tag: ['@regression', '@negative'] }, async ({ page }) => {
    test.slow();
    const resetPasswordPage = new ResetPasswordPage(page);

    await test.step('1. Open the Reset Password page', async () => {
        await resetPasswordPage.goto();
    });

    await test.step('2. Click Reset Password without a username', async () => {
        await resetPasswordPage.resetPasswordButton.click();
    });

    await test.step('3. Check that "Required" is shown under Username', async () => {
        await expect(resetPasswordPage.username.message('Required')).toBeVisible();
    });

    await test.step('4. Check that the Reset Password page is still open', async () => {
        await expect(page).toHaveURL('/web/index.php/auth/requestPasswordResetCode');
    });
});

test('TC12-AUTH-12_Reset request for an unknown username', { tag: '@regression' }, async ({ page }) => {
    test.slow();
    const resetPasswordPage = new ResetPasswordPage(page);

    await test.step('1. Open the Reset Password page', async () => {
        await resetPasswordPage.goto();
    });

    await test.step('2. Enter an unknown username', async () => {
        await resetPasswordPage.username.fill('unknown_qa_user');
    });

    await test.step('3. Click Reset Password', async () => {
        await resetPasswordPage.resetPasswordButton.click();
    });

    await test.step('4. Check that the reset link was not sent', async () => {
        await expect(page.getByRole('heading', { name: 'Reset password link was not sent' })).toBeVisible();
        await expect(page).toHaveURL(/sendPasswordResetFailure/);
    });
});
