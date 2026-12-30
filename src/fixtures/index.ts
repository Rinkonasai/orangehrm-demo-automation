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
    adminPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);

        await test.step('Log in as Admin', async () => {
            await loginPage.goto();
            await loginPage.login(admin.username, admin.password);
            await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
        });

        await use(page);
    },

    newEmployee: async ({ adminPage }, use) => {
        const uniqueNumber = String(Date.now());
        const newEmployee = {
            firstName: `QaEmp${uniqueNumber}`,
            lastName: 'Auto',
            employeeId: `E${uniqueNumber.slice(-9)}`,
            username: `qaemp${uniqueNumber}`,
            password: 'Passw0rd!123',
        };

        await use(newEmployee);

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

    newCandidate: async ({ adminPage }, use) => {
        const newCandidate = {
            firstName: `QaCan${Date.now()}`,
            lastName: 'Auto',
            email: 'qa.auto@example.com',
        };

        await use(newCandidate);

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
