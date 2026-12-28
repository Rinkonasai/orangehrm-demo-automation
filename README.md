# OrangeHRM UI Test Automation

End-to-end UI tests for the [OrangeHRM open source demo](https://opensource-demo.orangehrmlive.com), an HR management system, built with **Playwright** and **TypeScript**, with **Allure 3** reports.

The tests are based on a written [test plan](docs/test-plan.md): **58 test cases** covering **18 user stories** in **8 modules**.

## Highlights

- **Page Object Model:** one class per screen, plus shared components such as the side menu and form fields.
- **Custom fixtures:** tests start already logged in, with their own employee or candidate if they need one.
- **Automatic cleanup:** the fixtures delete the records a test created, even when the test fails.
- **Organised by user story:** each test file matches one user story in the test plan.
- **User-facing locators first:** roles and labels where the site supports them, CSS only where it doesn't. No test IDs.
- **Allure 3 report:** results grouped by module and user story, with the steps of every test.
- **No hardcoded credentials:** the Admin login comes from a `.env` file.

## Test coverage

| Module | User stories | Test cases |
|---|---|---|
| Authentication | US-01 to US-04 | 14 |
| Dashboard and navigation | US-05, US-06 | 5 |
| Admin: user management | US-07 to US-09 | 12 |
| PIM (employees) | US-10 to US-13 | 12 |
| Leave | US-14, US-15 | 6 |
| Recruitment | US-16 | 5 |
| My Info | US-17 | 2 |
| Directory | US-18 | 2 |
| **Total** | **18** | **58** |

## Getting started

You need [Node.js](https://nodejs.org) 22.18 or later.

1. Clone this repository and open its folder.

2. Install the packages and the browser:

   ```bash
   npm ci
   npx playwright install chromium
   ```

3. Copy `.env.example` to a new file named `.env`, and fill in the two values. The demo shows its login details on its [login page](https://opensource-demo.orangehrmlive.com).

   ```
   ADMIN_USERNAME=
   ADMIN_PASSWORD=
   ```

## Running the tests

| Command | What it does |
|---|---|
| `npm test` | Runs all tests |
| `npm run test:smoke` | Runs the 8 most important tests |
| `npm run test:negative` | Runs the tests for invalid input and errors |
| `npm run test:failed` | Reruns only the tests that failed last time |
| `npm run test:headed` | Shows the browser while testing |
| `npm run test:ui` | Opens Playwright's interactive mode |
| `npm run allure:generate` | Builds the Allure report from the last run |
| `npm run allure:open` | Opens the Allure report |
| `npm run typecheck` | Checks the TypeScript code |

To run only part of the tests:

| Command | What it does |
|---|---|
| `npm test tests/pim` | Runs one module |
| `npm test US-10` | Runs one user story |
| `npx playwright test -g "PIM-04"` | Runs one test case |

### When a test fails

Every test is split into named steps with `test.step()`, so the report shows exactly which step failed. Playwright saves a screenshot and a trace of the failed test. Build and open the [Allure report](#allure-report), then click the test to see both. The trace replays the test step by step, with the page, the network requests and the console at each step.

### Allure report

After a test run, build the report and open it:

```bash
npm run allure:generate
npm run allure:open
```

The report shows the tests by module and user story, with their steps and tags, and the screenshot and trace of each failed test. It is one file, `allure-report/index.html`, so it also opens with a double-click. Each test run replaces the results of the run before it.

### Tags

Every test has the same tags as in the test plan:

| Tag | Tests | Meaning |
|---|---|---|
| `@smoke` | 8 | Core flows that prove the application works |
| `@regression` | 58 | Every test |
| `@negative` | 23 | Invalid input and error handling |

## Project structure

```
├── .github/workflows/      GitHub Actions workflow
├── docs/test-plan.md       Test plan: scope, user stories and test cases
├── src/
│   ├── components/         Parts shared by many screens (side menu, form field, dialogs)
│   ├── config/             Reads the credentials, clears old Allure results
│   ├── fixtures/           Logged-in page, employees and candidates, with cleanup
│   ├── pages/              Page objects, one class per screen
│   └── tests/              One folder per module, one file per user story
├── .env.example            Template for the .env file
├── allurerc.mjs            Allure report settings
└── playwright.config.ts    Playwright settings
```

## Example test

```ts
test('TC07-PIM-07_Search by Employee Id', { tag: '@regression' }, async ({ adminPage, employee }) => {
    const employeeListPage = new EmployeeListPage(adminPage);

    await test.step('1. Open the Employee List', async () => {
        await employeeListPage.goto();
    });

    await test.step('2. Search by the Employee Id', async () => {
        await employeeListPage.searchById(employee.employeeId);
    });

    await test.step('3. Check that only this employee is listed', async () => {
        await expect(adminPage.getByText('(1) Record Found')).toBeVisible();
        await expect(employeeListPage.row(employee.employeeId)).toBeVisible();
    });
});
```

The two fixtures do the rest: `adminPage` logs in, and `employee` adds a new employee before the test and deletes it afterwards.

## Testing on a shared demo

The demo is public, so other people use the same site and data at the same time. The tests are written with that in mind:

- Every record gets a unique name, and tests only edit or delete records they created.
- The Admin account is never changed.
- Tests run one at a time, to keep the load on the demo low.

**Known limitation:** the demo is sometimes slow. A test can then fail because a page took too long to respond, not because of a bug. Rerunning with `npm run test:failed` shows which failures are real.

## Continuous integration

The [GitHub Actions workflow](.github/workflows/playwright.yml) runs on every push and pull request to `main` or `master`. It checks the types first, then runs the tests and saves the Allure report. Download `allure-report` under **Artifacts** on the page of the run. It needs two repository secrets: `ADMIN_USERNAME` and `ADMIN_PASSWORD`.

## Next steps

- API tests, in a separate project
- Smoke tests in a second browser
