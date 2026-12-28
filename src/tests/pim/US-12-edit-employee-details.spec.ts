import { test, expect } from '../../fixtures';
import { FormField } from '../../components/FormField';
import { EmployeeListPage } from '../../pages/EmployeeListPage';
import { PersonalDetailsPage } from '../../pages/PersonalDetailsPage';

test.slow(); // more time for every test in this file, including the fixtures

test('TC09-PIM-09_Edit personal details', { tag: '@regression' }, async ({ adminPage, employee }) => {
    const personalDetailsPage = new PersonalDetailsPage(adminPage);

    await test.step("1. Check that the employee's Personal Details page is open", async () => {
        await expect(personalDetailsPage.firstNameInput).toHaveValue(employee.firstName);
    });

    await test.step('2. Choose a nationality and marital status', async () => {
        await personalDetailsPage.nationality.select('Filipino');
        await personalDetailsPage.maritalStatus.select('Married');
    });

    await test.step('3. Click Save', async () => {
        await personalDetailsPage.saveButton.click();
    });

    await test.step('4. Check that "Successfully Updated" is shown', async () => {
        await expect(adminPage.getByText('Successfully Updated')).toBeVisible();
    });

    await test.step('5. Reload the page', async () => {
        await adminPage.reload();
    });

    await test.step('6. Check that the new details were kept', async () => {
        await expect(personalDetailsPage.nationality.group).toContainText('Filipino');
        await expect(personalDetailsPage.maritalStatus.group).toContainText('Married');
    });
});

test('TC10-PIM-10_Edit job details', { tag: '@regression' }, async ({ adminPage, employee }) => {
    const employeeListPage = new EmployeeListPage(adminPage);
    const personalDetailsPage = new PersonalDetailsPage(adminPage);
    const jobTitleField = new FormField(adminPage, 'Job Title');
    const employmentStatus = new FormField(adminPage, 'Employment Status');

    await test.step('1. Open the Job tab', async () => {
        const jobDetails = adminPage.waitForResponse(/job-details/);
        await personalDetailsPage.jobLink.click();
        await jobDetails; // the form is filled from this response, so choosing earlier would be lost
        await expect(adminPage.locator('.oxd-form-loader')).toBeHidden();
    });

    const jobTitle = await test.step('2. Choose a job title', async () => {
        await jobTitleField.group.locator('.oxd-select-text').click();
        const title = await adminPage.getByRole('option').nth(1).innerText(); // first real job title; the list is shared data
        await adminPage.getByRole('option').nth(1).click();
        return title;
    });

    await test.step('3. Choose an employment status', async () => {
        await employmentStatus.select('Full-Time Permanent');
    });

    await test.step('4. Click Save', async () => {
        await adminPage.getByRole('button', { name: 'Save' }).click();
    });

    await test.step('5. Check that "Successfully Updated" is shown', async () => {
        await expect(adminPage.getByText('Successfully Updated')).toBeVisible();
    });

    await test.step('6. Search for the employee in the Employee List', async () => {
        await employeeListPage.goto();
        await employeeListPage.searchById(employee.employeeId);
    });

    await test.step('7. Check that the new job title is listed', async () => {
        await expect(employeeListPage.row(employee.employeeId)).toContainText(jobTitle);
    });
});

test('TC11-PIM-11_Upload a profile picture', { tag: '@regression' }, async ({ adminPage, employee }) => {
    const personalDetailsPage = new PersonalDetailsPage(adminPage);

    await test.step("1. Check that the employee's Personal Details page is open", async () => {
        await expect(personalDetailsPage.firstNameInput).toHaveValue(employee.firstName);
    });

    await test.step('2. Click the profile picture', async () => {
        await personalDetailsPage.profilePicture.click();
        await expect(adminPage).toHaveURL(/viewPhotograph/);
    });

    await test.step('3. Choose a picture to upload', async () => {
        // A 1x1 pixel PNG, so its size proves the new picture replaced the default one
        const picture = Buffer.from(
            'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
            'base64',
        );
        await adminPage.locator('input[type="file"]').setInputFiles({ name: 'photo.png', mimeType: 'image/png', buffer: picture });
    });

    await test.step('4. Click Save', async () => {
        await adminPage.getByRole('button', { name: 'Save' }).click();
    });

    await test.step('5. Check that "Successfully Updated" is shown', async () => {
        await expect(adminPage.getByText('Successfully Updated')).toBeVisible();
    });

    await test.step('6. Reload the page', async () => {
        await adminPage.reload();
    });

    await test.step('7. Check that the new picture is shown', async () => {
        await expect(personalDetailsPage.profilePicture.locator('img')).toHaveJSProperty('naturalWidth', 1);
    });
});
