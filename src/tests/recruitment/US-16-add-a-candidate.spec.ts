import { test, expect } from '../../fixtures';
import { AddCandidatePage } from '../../pages/AddCandidatePage';
import { CandidatesPage } from '../../pages/CandidatesPage';

test.slow(); // more time for every test in this file, including the fixtures

test('TC01-REC-01_Add a candidate', { tag: '@regression' }, async ({ adminPage, newCandidate }) => {
    const addCandidatePage = new AddCandidatePage(adminPage);

    await test.step('1. Open the Add Candidate page', async () => {
        await addCandidatePage.goto();
    });

    await test.step('2. Fill in the candidate details', async () => {
        await addCandidatePage.fillCandidate(newCandidate.firstName, newCandidate.lastName, newCandidate.email);
    });

    await test.step('3. Click Save', async () => {
        await addCandidatePage.saveButton.click();
    });

    await test.step('4. Check that the candidate was saved', async () => {
        await expect(adminPage.getByText('Successfully Saved')).toBeVisible();
        await expect(adminPage).toHaveURL(/addCandidate\/\d+/);
    });

    await test.step("5. Check that the candidate's details are shown", async () => {
        await expect(addCandidatePage.firstNameInput).toHaveValue(newCandidate.firstName);
        await expect(addCandidatePage.lastNameInput).toHaveValue(newCandidate.lastName);
        await expect(addCandidatePage.email.input).toHaveValue(newCandidate.email);
    });
});

test('TC02-REC-02_Required fields for a candidate', { tag: ['@regression', '@negative'] }, async ({ adminPage }) => {
    const addCandidatePage = new AddCandidatePage(adminPage);

    await test.step('1. Open the Add Candidate page', async () => {
        await addCandidatePage.goto();
    });

    await test.step('2. Click Save without filling in anything', async () => {
        await addCandidatePage.saveButton.click();
    });

    await test.step('3. Check that "Required" is shown under First Name, Last Name and Email', async () => {
        await expect(addCandidatePage.nameRequiredMessage('First Name')).toBeVisible();
        await expect(addCandidatePage.nameRequiredMessage('Last Name')).toBeVisible();
        await expect(addCandidatePage.email.message('Required')).toBeVisible();
    });
});

test('TC03-REC-03_Email must be valid', { tag: ['@regression', '@negative'] }, async ({ adminPage }) => {
    const addCandidatePage = new AddCandidatePage(adminPage);

    await test.step('1. Open the Add Candidate page', async () => {
        await addCandidatePage.goto();
    });

    await test.step('2. Enter an invalid email', async () => {
        await addCandidatePage.email.fill('abc');
    });

    await test.step('3. Click Save', async () => {
        await addCandidatePage.saveButton.click();
    });

    await test.step('4. Check that the expected email format is shown under Email', async () => {
        await expect(addCandidatePage.email.message('Expected format: admin@example.com')).toBeVisible();
    });
});

test('TC04-REC-04_Attach a CV', { tag: '@regression' }, async ({ adminPage, newCandidate }) => {
    const addCandidatePage = new AddCandidatePage(adminPage);

    await test.step('1. Open the Add Candidate page', async () => {
        await addCandidatePage.goto();
    });

    await test.step('2. Fill in the candidate details', async () => {
        await addCandidatePage.fillCandidate(newCandidate.firstName, newCandidate.lastName, newCandidate.email);
    });

    await test.step('3. Attach a CV', async () => {
        await addCandidatePage.resumeInput.setInputFiles({
            name: 'sample-cv.pdf',
            mimeType: 'application/pdf',
            buffer: Buffer.from('%PDF-1.4 sample'),
        });
    });

    await test.step('4. Click Save', async () => {
        await addCandidatePage.saveButton.click();
    });

    await test.step('5. Check that the candidate was saved', async () => {
        await expect(adminPage.getByText('Successfully Saved')).toBeVisible();
        await expect(adminPage).toHaveURL(/addCandidate\/\d+/);
    });

    await test.step('6. Check that the CV is listed', async () => {
        await expect(adminPage.getByText('sample-cv.pdf')).toBeVisible();
    });
});

test('TC05-REC-05_Delete a candidate', { tag: '@regression' }, async ({ adminPage, candidate }) => {
    const candidatesPage = new CandidatesPage(adminPage);

    await test.step('1. Open the Candidates list', async () => {
        await candidatesPage.goto();
    });

    await test.step('2. Search for the candidate, delete them and confirm', async () => {
        await candidatesPage.deleteCandidate(candidate.firstName);
    });

    await test.step('3. Check that "Successfully Deleted" is shown', async () => {
        await expect(adminPage.getByText('Successfully Deleted')).toBeVisible();
    });

    await test.step('4. Check that the candidate is no longer listed', async () => {
        await expect(candidatesPage.row(candidate.firstName)).toHaveCount(0);
        await expect(candidatesPage.noRecordsFound).toBeVisible();
    });
});
