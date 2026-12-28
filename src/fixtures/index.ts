import { test as base, expect, type Page } from '@playwright/test';
import { admin } from '../config/credentials';
import { AddCandidatePage } from '../pages/AddCandidatePage';
import { AddEmployeePage } from '../pages/AddEmployeePage';
import { CandidatesPage } from '../pages/CandidatesPage';
import { EmployeeListPage } from '../pages/EmployeeListPage';
import { LoginPage } from '../pages/LoginPage';

type Employee = {
    firstName: string;
    lastName: string;
    employeeId: string;
    username: string;
    password: string;
};

type Candidate = {
    firstName: string;
    lastName: string;
    email: string;
};

type Fixtures = {
    adminPage: Page;
    newEmployee: Employee;
    employee: Employee;
    employeeWithLogin: Employee;
    newCandidate: Candidate;
    candidate: Candidate;
};

export const test = base.extend<Fixtures>({
    // A page that is already logged in as Admin
    adminPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);

        await test.step('Log in as Admin', async () => {
            await loginPage.goto();
            await loginPage.login(admin.username, admin.password);
            await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
        });

        await use(page); // the test runs here
    },

    // Unique details for an employee that the test will add itself, deleted afterwards
    newEmployee: async ({ adminPage }, use) => {
        const uniqueNumber = String(Date.now());
        const newEmployee = {
            firstName: `QaEmp${uniqueNumber}`,
            lastName: 'Auto',
            employeeId: `E${uniqueNumber.slice(-9)}`, // the site allows 10 characters at most
            username: `qaemp${uniqueNumber}`,
            password: 'Passw0rd!123',
        };

        await use(newEmployee); // the test runs here

        // Clean up, also when the test failed. The employee may already be gone if the test deleted it.
        const employeeListPage = new EmployeeListPage(adminPage);
        const row = employeeListPage.row(newEmployee.employeeId);
        await test.step('Clean up: delete the employee if it still exists', async () => {
            await employeeListPage.goto();
            await employeeListPage.searchById(newEmployee.employeeId);
            await expect(row.or(employeeListPage.noRecordsFound)).toBeVisible();
            if (await row.isVisible()) {
                await employeeListPage.deleteEmployee(newEmployee.employeeId);
                await expect(adminPage.getByText('Successfully Deleted')).toBeVisible();
            }
        });
    },

    // An employee that already exists. The test starts on their Personal Details page.
    employee: async ({ adminPage, newEmployee }, use) => {
        const addEmployeePage = new AddEmployeePage(adminPage);

        await test.step('Create an employee', async () => {
            await addEmployeePage.goto();
            await addEmployeePage.addEmployee(newEmployee.firstName, newEmployee.lastName, newEmployee.employeeId);
            await expect(adminPage.getByText('Successfully Saved')).toBeVisible();
            await expect(adminPage).toHaveURL(/viewPersonalDetails/);
        });

        await use(newEmployee);
    },

    // The same, but the employee can also log in with their username and password
    employeeWithLogin: async ({ adminPage, newEmployee }, use) => {
        const addEmployeePage = new AddEmployeePage(adminPage);

        await test.step('Create an employee with a login', async () => {
            await addEmployeePage.goto();
            await addEmployeePage.addEmployeeWithLogin(
                newEmployee.firstName,
                newEmployee.lastName,
                newEmployee.employeeId,
                newEmployee.username,
                newEmployee.password,
            );
            await expect(adminPage.getByText('Successfully Saved')).toBeVisible();
            await expect(adminPage).toHaveURL(/viewPersonalDetails/);
        });

        await use(newEmployee);
    },

    // Unique details for a candidate that the test will add itself, deleted afterwards
    newCandidate: async ({ adminPage }, use) => {
        const newCandidate = {
            firstName: `QaCan${Date.now()}`,
            lastName: 'Auto',
            email: 'qa.auto@example.com',
        };

        await use(newCandidate); // the test runs here

        // Clean up, also when the test failed. The name field only suggests candidates that still exist.
        const candidatesPage = new CandidatesPage(adminPage);
        const suggestion = adminPage.getByRole('option', { name: newCandidate.firstName });
        const noSuggestion = adminPage.getByRole('option', { name: 'No Records Found' });
        await test.step('Clean up: delete the candidate if it still exists', async () => {
            await candidatesPage.goto();
            await candidatesPage.candidateName.fill(newCandidate.firstName);
            await expect(suggestion.or(noSuggestion)).toBeVisible();
            if (await suggestion.isVisible()) {
                await candidatesPage.deleteCandidate(newCandidate.firstName);
                await expect(adminPage.getByText('Successfully Deleted')).toBeVisible();
            }
        });
    },

    // A candidate that already exists. The test starts on their Application page.
    candidate: async ({ adminPage, newCandidate }, use) => {
        const addCandidatePage = new AddCandidatePage(adminPage);

        await test.step('Create a candidate', async () => {
            await addCandidatePage.goto();
            await addCandidatePage.fillCandidate(newCandidate.firstName, newCandidate.lastName, newCandidate.email);
            await addCandidatePage.saveButton.click();
            await expect(adminPage.getByText('Successfully Saved')).toBeVisible();
            await expect(adminPage).toHaveURL(/addCandidate\/\d+/);
        });

        await use(newCandidate);
    },
});

export { expect };
