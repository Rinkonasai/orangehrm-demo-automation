# UI Test Plan: OrangeHRM

| | |
|---|---|
| **Application under test** | OrangeHRM Open Source demo: https://opensource-demo.orangehrmlive.com |
| **Version observed** | OrangeHRM OS 5.9.1 |
| **Test level** | UI (end-to-end, browser) |
| **Prepared by** | John Remmon G. Castor |
| **Automation** | Playwright with TypeScript; all 58 test cases are automated |
| **Version** | 1.2, 2026-12-31 |

> **About expected results.** The cases were checked against the running demo while they were automated, and the exact messages below come from the real pages. Version 1.2 updates the process: test data, cleanup, execution and reporting.

---

## 1. Scope

### In scope
UI behaviour of OrangeHRM, organised into modules by user story:

| # | Module | User stories |
|---|---|---|
| 1 | Authentication | US-01 Login, US-02 Logout, US-03 Reset password, US-04 Protected pages |
| 2 | Dashboard and navigation | US-05 Dashboard, US-06 Main menu |
| 3 | Admin: user management | US-07 Add a system user, US-08 Search system users, US-09 Edit and delete a system user |
| 4 | PIM (employees) | US-10 Add an employee, US-11 Search employees, US-12 Edit employee details, US-13 Delete an employee |
| 5 | Leave | US-14 Assign leave, US-15 View the leave list |
| 6 | Recruitment | US-16 Add a candidate |
| 7 | My Info | US-17 Update my contact details |
| 8 | Directory | US-18 Find a colleague |

### Out of scope (for this phase)
- API testing (planned as a separate project)
- Modules not listed above: Time, Performance, Claim, Buzz, Maintenance
- Email delivery (for example password-reset emails)
- Performance, load, security, and cross-browser visual comparison
- Third-party links in the footer (LinkedIn, Facebook, X, YouTube)

---

## 2. Rules of engagement (shared demo)

The demo is **public and shared**: everyone uses the same Admin account and the same data. To avoid breaking it for other people, and to keep tests reliable:

1. **Never change or delete the Admin account** (its password, role or status). Every other user of the demo depends on it.
2. **Only edit or delete records the test created itself.** Never touch existing employees, users or candidates.
3. **Give every created record a unique name**, for example `QaEmp1734567890123`, so tests can find their own data and never collide.
4. **Clean up** every record the test created. The fixtures do this after each test, even when the test fails.
5. **Never depend on existing records** (a specific employee or user) except the Admin login itself. Some tests do use the demo's own options, such as the leave type "CAN - Vacation". The demo resets periodically, and other people change data constantly.

---

## 3. Conventions

**Test case ID:** `TC-<MODULE>-<NN>`, for example `TC-AUTH-01`.

**Automated tests:** one folder per module and one file per user story, for example `src/tests/authentication/US-01-login.spec.ts`. The test title contains the module and number of the test case, so `TC-AUTH-01` is `TC01-AUTH-01_Login with valid credentials`. Each test is split into numbered steps.

**Priority**
- **P1 (critical):** core business flow; a failure blocks release
- **P2 (high):** important feature or key negative case
- **P3 (medium):** secondary feature or cosmetic behaviour

**Tags** (for `--grep`)
- `@smoke`: a small, fast set that proves the application works (P1 only)
- `@regression`: every test case
- `@negative`: invalid input or error-handling cases

**Common UI behaviour in OrangeHRM** (referred to in the cases below)
- **Success toast:** after save, update or delete, a short notification appears in the corner with "Success" and a message such as "Successfully Saved", "Successfully Updated" or "Successfully Deleted". It disappears after a few seconds.
- **Required-field error:** an empty required field shows "Required" under it.
- **Empty search:** a search with no matches shows "No Records Found".
- **Delete confirmation:** deleting asks for confirmation in a dialog before anything is removed.

---

## 4. Test data strategy

| Data | Approach |
|---|---|
| Admin login | Read from `ADMIN_USERNAME` and `ADMIN_PASSWORD`: from a `.env` file on a local machine (not committed), and from repository secrets on GitHub. |
| Employees and candidates | Created by **fixtures** before the test, with a timestamp in the name to make it unique, and deleted by the same fixtures afterwards. |
| System users | Created in the test and linked to an employee from a fixture. |
| Passwords for new users | A fixed test password that meets OrangeHRM's strength rules (letters, numbers, a symbol, at least 8 characters). |
| Leave dates | A **random working day next year**, from `getLeaveDate()` in `src/utils/leaveDate.ts`. The date is part of the step name, so the report shows which one was used. TC-LEAVE-04 uses fixed dates. |
| Date format | `yyyy-dd-mm`, as shown in the field's placeholder on this demo, not `yyyy-mm-dd`. |
| Files (CV, profile picture) | Small files created in the test itself, so no sample files are kept in the repo. |

---

## 5. Known automation risks

| Risk | Impact | Suggested handling |
|---|---|---|
| Shared demo: other people change or delete data | A test that relies on existing data fails at random | Rules of engagement (section 2): create your own data |
| Demo resets periodically | Records disappear between runs | Never rely on data from an earlier run |
| Slow responses on the public demo | Tests time out | `test.slow()` gives each test more time, failed tests are retried up to twice on GitHub, and tests run one at a time. Never fixed waits |
| A random leave date falls on a holiday set in the demo | Assigning leave fails without a real bug | Check the date in the step name, then rerun the test |
| **Toasts disappear after a few seconds** | Assertion misses the message | Assert the toast straight after the action; web-first assertions retry while it's visible |
| **Labels aren't linked to inputs** (no `for`/`id`) | `getByLabel` doesn't work | Find the input group by its label text, then the input inside it (the `FormField` component) |
| **Dropdowns are custom `<div>`s**, not `<select>` | `selectOption()` doesn't work | Click the dropdown open, then click the option (role `option` / `listbox`) |
| **Autocomplete fields** (for example Employee Name) | Typing alone doesn't select a value; suggestions load asynchronously | Type, wait for the suggestion list, then click the matching suggestion |
| **Lists and forms load after the page appears** | A late response overwrites a filtered list or clears typed values | Wait for "Records Found", or for the form's data response, before searching or typing |
| Loading spinners and page transitions in a single-page app | Acting too early | Rely on auto-waiting and assert the destination page's heading |
| Generated attributes such as `data-v-1a2b3c4d` | Change between versions | Never use them in locators |

---

## 6. Test cases by user story

### Module 1: Authentication

#### US-01 Login
> **As an** employee or administrator, **I want to** log in with my username and password, **so that** I can use OrangeHRM.

**Acceptance criteria**
1. Valid credentials open the Dashboard.
2. Invalid credentials show an error and keep the user on the login page.
3. Username and password are both required.

| ID | Title | Preconditions | Steps | Expected result | Priority | Tags |
|---|---|---|---|---|---|---|
| TC-AUTH-01 | Login with valid credentials | On the login page | 1. Enter the Admin username and password<br>2. Click **Login** | URL ends with `/dashboard/index`; "Dashboard" is shown in the top bar | P1 | @smoke @regression |
| TC-AUTH-02 | Login with a wrong password | On the login page | 1. Enter the Admin username and a wrong password<br>2. Click **Login** | Error "Invalid credentials" is shown; user stays on the login page | P2 | @regression @negative |
| TC-AUTH-03 | Login with an unknown username | On the login page | 1. Enter a username that doesn't exist and any password<br>2. Click **Login** | Error "Invalid credentials" is shown | P2 | @regression @negative |
| TC-AUTH-04 | Login with empty fields | On the login page | 1. Leave both fields empty<br>2. Click **Login** | "Required" is shown under **both** Username and Password; no login happens | P2 | @regression @negative |
| TC-AUTH-05 | Login with only a username | On the login page | 1. Enter a username, leave password empty<br>2. Click **Login** | "Required" is shown under Password only | P3 | @regression @negative |
| TC-AUTH-06 | Password is masked | On the login page | 1. Type into the Password field | Characters are hidden (the field is a password field) | P3 | @regression |

#### US-02 Logout
> **As a** logged-in user, **I want to** log out, **so that** nobody else can use my session.

| ID | Title | Preconditions | Steps | Expected result | Priority | Tags |
|---|---|---|---|---|---|---|
| TC-AUTH-07 | Logout | Logged in as Admin | 1. Click the user name and avatar in the top-right corner<br>2. Click **Logout** | User is returned to the login page; the "Login" heading is shown | P1 | @smoke @regression |
| TC-AUTH-08 | Back button after logout doesn't restore the session | Just logged out | 1. Press the browser **Back** button | User isn't shown the Dashboard; the login page is shown again | P2 | @regression @negative |

#### US-03 Reset password
> **As a** user who forgot my password, **I want to** request a reset, **so that** I can get back into my account.

| ID | Title | Preconditions | Steps | Expected result | Priority | Tags |
|---|---|---|---|---|---|---|
| TC-AUTH-09 | Open the reset password page | On the login page | 1. Click **Forgot your password?** | "Reset Password" heading is shown, with a Username field and **Cancel** and **Reset Password** buttons; URL ends with `/auth/requestPasswordResetCode` | P2 | @regression |
| TC-AUTH-10 | Cancel returns to login | On the reset password page | 1. Click **Cancel** | Login page is shown | P3 | @regression |
| TC-AUTH-11 | Reset requires a username | On the reset password page | 1. Leave Username empty<br>2. Click **Reset Password** | "Required" is shown under Username | P3 | @regression @negative |
| TC-AUTH-12 | Reset request for an unknown username | On the reset password page | 1. Enter a username that doesn't exist<br>2. Click **Reset Password** | "Reset password link was not sent" heading is shown; URL ends with `/auth/sendPasswordResetFailure` | P3 | @regression |

> Use a made-up username in TC-AUTH-12, never `Admin`, so the test doesn't send reset requests for the shared account.

#### US-04 Protected pages
> **As the** company, **we want** internal pages to require login, **so that** employee data stays private.

| ID | Title | Preconditions | Steps | Expected result | Priority | Tags |
|---|---|---|---|---|---|---|
| TC-AUTH-13 | Protected page redirects to login | Logged out | 1. Open `/web/index.php/dashboard/index` directly | User is redirected to the login page (verified) | P1 | @smoke @regression @negative |
| TC-AUTH-14 | Other module pages redirect to login | Logged out | 1. Open a PIM page directly, for example `/web/index.php/pim/viewEmployeeList` | User is redirected to the login page | P2 | @regression @negative |

---

### Module 2: Dashboard and navigation

#### US-05 Dashboard
> **As a** user, **I want** an overview when I log in, **so that** I can see what needs my attention.

| ID | Title | Preconditions | Steps | Expected result | Priority | Tags |
|---|---|---|---|---|---|---|
| TC-DASH-01 | Dashboard widgets load | Logged in as Admin | 1. Open the Dashboard | The widgets load, including "Time at Work", "My Actions" and "Quick Launch" | P2 | @regression |
| TC-DASH-02 | Quick Launch shortcut opens its page | On the Dashboard | 1. Click **Assign Leave** in Quick Launch | The Assign Leave page opens | P3 | @regression |

#### US-06 Main menu
> **As a** user, **I want to** move between modules from the side menu, **so that** I can reach any feature quickly.

| ID | Title | Preconditions | Steps | Expected result | Priority | Tags |
|---|---|---|---|---|---|---|
| TC-NAV-01 | Side menu opens each module | Logged in as Admin | 1. Click each menu item in turn: Admin, PIM, Leave, Recruitment, My Info, Directory | Each click opens that module; the top bar shows the module's name (My Info shows "PIM", because it belongs to that module) | P1 | @smoke @regression |
| TC-NAV-02 | Menu search filters items | Logged in as Admin | 1. Type "PIM" in the menu's **Search** box | Only matching menu items are listed | P3 | @regression |
| TC-NAV-03 | Menu search with no matches | Logged in as Admin | 1. Type a nonsense term in the menu's Search box | No menu items are listed | P3 | @regression @negative |

---

### Module 3: Admin: user management

#### US-07 Add a system user
> **As an** administrator, **I want to** create login accounts for employees, **so that** they can access OrangeHRM.

**Acceptance criteria**
1. A system user is linked to an existing employee.
2. User role, status, username and a confirmed password are required.
3. The username must be unique.
4. Passwords must match and meet the strength rules.

| ID | Title | Preconditions | Steps | Expected result | Priority | Tags |
|---|---|---|---|---|---|---|
| TC-ADM-01 | Add a system user | Logged in as Admin; an employee created by this test exists | 1. **Admin** → **Add**<br>2. Choose User Role "ESS" and Status "Enabled"<br>3. Type the employee's name and pick it from the suggestions<br>4. Enter a unique username, a strong password, and the same password in Confirm Password<br>5. Click **Save** | Success toast is shown; the System Users list opens; searching for the username finds the new user | P1 | @smoke @regression |
| TC-ADM-02 | Required fields when adding a user | On the Add User page | 1. Click **Save** without filling anything | "Required" is shown under every required field except Confirm Password, which shows "Passwords do not match" | P2 | @regression @negative |
| TC-ADM-03 | Passwords must match | On the Add User page | 1. Enter different values in Password and Confirm Password | "Passwords do not match" is shown under Confirm Password; the user isn't saved | P2 | @regression @negative |
| TC-ADM-04 | Username must be unique | On the Add User page | 1. Enter the username `Admin` | "Already exists" is shown under Username | P2 | @regression @negative |
| TC-ADM-05 | Employee must be chosen from suggestions | On the Add User page | 1. Type a name in Employee Name without picking a suggestion<br>2. Click **Save** | "Invalid" is shown under Employee Name; the user isn't saved | P3 | @regression @negative |

#### US-08 Search system users
> **As an** administrator, **I want to** find users by their details, **so that** I can manage their access.

| ID | Title | Preconditions | Steps | Expected result | Priority | Tags |
|---|---|---|---|---|---|---|
| TC-ADM-06 | Search by username | On **Admin** → User Management | 1. Enter `Admin` in Username<br>2. Click **Search** | Results show the Admin user; the record count matches the rows shown | P2 | @regression |
| TC-ADM-07 | Search by user role | On **Admin** → User Management | 1. Choose User Role "Admin"<br>2. Click **Search** | Every row in the results has the role "Admin" | P2 | @regression |
| TC-ADM-08 | Search with no matches | On **Admin** → User Management | 1. Enter a username that doesn't exist<br>2. Click **Search** | "No Records Found" is shown | P3 | @regression @negative |
| TC-ADM-09 | Reset clears the filters | Filters have been filled in | 1. Click **Reset** | All filters are cleared and the full list is shown | P3 | @regression |

#### US-09 Edit and delete a system user
> **As an** administrator, **I want to** change or remove user accounts, **so that** access stays correct when people change roles or leave.

| ID | Title | Preconditions | Steps | Expected result | Priority | Tags |
|---|---|---|---|---|---|---|
| TC-ADM-10 | Edit a user's status | A system user created by this test exists | 1. Search for the user<br>2. Click the edit (pencil) icon<br>3. Change Status to "Disabled", click **Save** | Success toast is shown; the user's row shows status "Disabled" | P2 | @regression |
| TC-ADM-11 | Delete a user | A system user created by this test exists | 1. Search for the user<br>2. Click the delete (bin) icon<br>3. Confirm deletion | Success toast is shown; searching for the username shows "No Records Found" | P2 | @regression |
| TC-ADM-12 | Cancel a delete | A system user created by this test exists | 1. Click the delete icon<br>2. Click **No, Cancel** in the dialog | The dialog closes; the user is still listed | P3 | @regression |

---

### Module 4: PIM (employees)

#### US-10 Add an employee
> **As an** HR administrator, **I want to** add new employees, **so that** their records are kept in the system.

**Acceptance criteria**
1. First name and last name are required; middle name is optional.
2. An Employee Id is filled in automatically and can be changed.
3. Login details can optionally be created at the same time.
4. After saving, the employee's Personal Details page opens.

| ID | Title | Preconditions | Steps | Expected result | Priority | Tags |
|---|---|---|---|---|---|---|
| TC-PIM-01 | Add an employee | Logged in as Admin | 1. **PIM** → **Add**<br>2. Enter a unique first name and a last name<br>3. Click **Save** | Success toast is shown; the Personal Details page opens with the same first and last name | P1 | @smoke @regression |
| TC-PIM-02 | First and last name are required | On the Add Employee page | 1. Clear the name fields and click **Save** | "Required" is shown under First Name and Last Name | P2 | @regression @negative |
| TC-PIM-03 | Employee Id is filled in automatically | On the Add Employee page | 1. Look at the Employee Id field | It already has a value | P3 | @regression |
| TC-PIM-04 | Add an employee with login details | On the Add Employee page | 1. Enter names<br>2. Turn on **Create Login Details**<br>3. Enter a unique username, status, password and confirm password<br>4. Click **Save** | Success toast is shown; the new username can be found in **Admin** → User Management | P2 | @regression |
| TC-PIM-05 | Employee Id must be unique | On the Add Employee page | 1. Replace Employee Id with the Id of an employee created earlier in the test<br>2. Click **Save** | "Employee Id already exists" is shown under Employee Id | P3 | @regression @negative |

#### US-11 Search employees
> **As an** HR administrator, **I want to** search the employee list, **so that** I can find a person's record quickly.

| ID | Title | Preconditions | Steps | Expected result | Priority | Tags |
|---|---|---|---|---|---|---|
| TC-PIM-06 | Search by employee name | An employee created by this test exists | 1. **PIM** → Employee List<br>2. Type the employee's name and pick it from the suggestions<br>3. Click **Search** | The result list contains that employee | P1 | @smoke @regression |
| TC-PIM-07 | Search by Employee Id | An employee created by this test exists | 1. Enter the employee's Id<br>2. Click **Search** | Exactly that employee is listed | P2 | @regression |
| TC-PIM-08 | Search with no matches | On the Employee List | 1. Enter an Employee Id that doesn't exist<br>2. Click **Search** | "No Records Found" is shown | P3 | @regression @negative |

#### US-12 Edit employee details
> **As an** HR administrator, **I want to** update an employee's details, **so that** their record stays accurate.

| ID | Title | Preconditions | Steps | Expected result | Priority | Tags |
|---|---|---|---|---|---|---|
| TC-PIM-09 | Edit personal details | An employee created by this test exists | 1. Open the employee's record<br>2. Change Nationality and Marital Status<br>3. Click **Save** in Personal Details | Success toast is shown; after reloading the page, the new values are still there | P2 | @regression |
| TC-PIM-10 | Edit job details | An employee created by this test exists | 1. Open the employee's **Job** tab<br>2. Choose a Job Title and Employment Status<br>3. Click **Save** | Success toast is shown; the Employee List shows the new job title for this employee | P2 | @regression |
| TC-PIM-11 | Upload a profile picture | An employee created by this test exists | 1. Open the employee's record<br>2. Click the profile picture and upload a small image<br>3. Click **Save** | Success toast is shown; the new picture is displayed | P3 | @regression |

#### US-13 Delete an employee
> **As an** HR administrator, **I want to** delete employee records, **so that** only current, valid records are kept.

| ID | Title | Preconditions | Steps | Expected result | Priority | Tags |
|---|---|---|---|---|---|---|
| TC-PIM-12 | Delete an employee | An employee created by this test exists | 1. Search for the employee<br>2. Click the delete icon on their row<br>3. Confirm | Success toast is shown; searching again shows "No Records Found" | P2 | @regression |

---

### Module 5: Leave

#### US-14 Assign leave
> **As an** HR administrator, **I want to** assign leave to an employee, **so that** their time off is recorded.

**Acceptance criteria**
1. Employee, leave type and date range are required.
2. If the employee doesn't have enough balance, the system warns before assigning.
3. Assigned leave appears in the Leave List.

| ID | Title | Preconditions | Steps | Expected result | Priority | Tags |
|---|---|---|---|---|---|---|
| TC-LEAVE-01 | Assign leave with enough balance | An employee created by this test has a leave entitlement for the chosen leave type (add one under **Leave** → **Entitlements** → **Add Entitlements**) | 1. **Leave** → **Assign Leave**<br>2. Pick the employee from the suggestions<br>3. Choose the leave type, and use the same random working day next year as From Date and To Date<br>4. Click **Assign** | The leave balance shows 10 days before assigning; success toast is shown | P1 | @smoke @regression |
| TC-LEAVE-02 | Assign leave without enough balance | An employee created by this test, with no entitlement | 1. Fill in Assign Leave as above<br>2. Click **Assign** | A dialog says "Employee does not have sufficient leave balance for leave request" and offers Cancel and Ok | P2 | @regression @negative |
| TC-LEAVE-03 | Required fields when assigning leave | On Assign Leave | 1. Click **Assign** without filling anything | "Required" is shown under each required field | P2 | @regression @negative |
| TC-LEAVE-04 | To Date before From Date | On Assign Leave | 1. Set a To Date earlier than From Date | "To date should be after from date" is shown under To Date | P3 | @regression @negative |

#### US-15 View the leave list
> **As an** HR administrator, **I want to** filter leave requests, **so that** I can review and approve them.

| ID | Title | Preconditions | Steps | Expected result | Priority | Tags |
|---|---|---|---|---|---|---|
| TC-LEAVE-05 | Assigned leave appears in the list | An employee created by this test has leave assigned on a random working day next year, as in TC-LEAVE-01 | 1. **Leave** → **Leave List**<br>2. Set the date range to include the assigned leave and filter by the employee<br>3. Click **Search** | The assigned leave is listed with the correct dates and status "Scheduled" | P2 | @regression |
| TC-LEAVE-06 | Filter by status | On Leave List | 1. Keep the default status "Pending Approval"<br>2. Click **Search** | Every listed request has that status, or "No Records Found" is shown | P3 | @regression |

---

### Module 6: Recruitment

#### US-16 Add a candidate
> **As a** recruiter, **I want to** add candidates, **so that** I can track them through hiring.

| ID | Title | Preconditions | Steps | Expected result | Priority | Tags |
|---|---|---|---|---|---|---|
| TC-REC-01 | Add a candidate | Logged in as Admin | 1. **Recruitment** → **Candidates** → **Add**<br>2. Enter a unique first name, last name and an email<br>3. Click **Save** | Success toast is shown; the candidate's page opens with the entered details | P2 | @regression |
| TC-REC-02 | Required fields for a candidate | On Add Candidate | 1. Click **Save** without filling anything | "Required" is shown under First Name, Last Name and Email | P2 | @regression @negative |
| TC-REC-03 | Email must be valid | On Add Candidate | 1. Enter an invalid email, for example `abc`<br>2. Click **Save** | "Expected format: admin@example.com" is shown under Email | P3 | @regression @negative |
| TC-REC-04 | Attach a CV | On Add Candidate | 1. Fill required fields<br>2. Upload a small PDF as the resume<br>3. Click **Save** | Success toast is shown; the file name is shown on the candidate's page | P3 | @regression |
| TC-REC-05 | Delete a candidate | A candidate created by this test exists | 1. Find the candidate in the Candidates list<br>2. Delete and confirm | Success toast is shown; the candidate is no longer listed | P3 | @regression |

---

### Module 7: My Info

#### US-17 Update my contact details
> **As an** employee, **I want to** keep my contact details up to date, **so that** the company can reach me.

| ID | Title | Preconditions | Steps | Expected result | Priority | Tags |
|---|---|---|---|---|---|---|
| TC-MYINFO-01 | Update contact details | Logged in **as a user created by this test** (not Admin, so the shared account isn't changed) | 1. **My Info** → **Contact Details**<br>2. Enter street, city and mobile number<br>3. Click **Save** | Success toast is shown; after reloading, the values are still there | P3 | @regression |
| TC-MYINFO-02 | Work email must be valid | Same as above | 1. Enter an invalid Work Email<br>2. Click **Save** | "Expected format: admin@example.com" is shown under Work Email | P3 | @regression @negative |

---

### Module 8: Directory

#### US-18 Find a colleague
> **As an** employee, **I want to** look up colleagues, **so that** I can contact them.

| ID | Title | Preconditions | Steps | Expected result | Priority | Tags |
|---|---|---|---|---|---|---|
| TC-DIR-01 | Search the directory by name | An employee created by this test exists | 1. **Directory**<br>2. Type the employee's name and pick it from the suggestions<br>3. Click **Search** | A card for that employee is shown | P3 | @regression |
| TC-DIR-02 | Reset the directory search | A search has been done | 1. Click **Reset** | All employee cards are shown again | P3 | @regression |

---

## 7. Summary

| Module | User stories | Test cases | P1 | P2 | P3 |
|---|---|---|---|---|---|
| Authentication | US-01 to US-04 | 14 | 3 | 6 | 5 |
| Dashboard and navigation | US-05, US-06 | 5 | 1 | 1 | 3 |
| Admin: user management | US-07 to US-09 | 12 | 1 | 7 | 4 |
| PIM | US-10 to US-13 | 12 | 2 | 6 | 4 |
| Leave | US-14, US-15 | 6 | 1 | 3 | 2 |
| Recruitment | US-16 | 5 | 0 | 2 | 3 |
| My Info | US-17 | 2 | 0 | 0 | 2 |
| Directory | US-18 | 2 | 0 | 0 | 2 |
| **Total** | **18** | **58** | **8** | **25** | **25** |

**Smoke suite (8):** TC-AUTH-01, TC-AUTH-07, TC-AUTH-13, TC-NAV-01, TC-ADM-01, TC-PIM-01, TC-PIM-06, TC-LEAVE-01

---

## 8. Test execution and reporting

| | |
|---|---|
| **Browser** | Chromium |
| **Order** | One test at a time, to keep the load on the shared demo low |
| **On a local machine** | `npm test` runs everything; `npm run test:smoke` and `npm run test:negative` run one tag; `npm test US-14` runs one user story |
| **On GitHub** | GitHub Actions checks the types and runs all tests on every push and pull request to `main` |
| **Retries** | None on a local machine, up to two on GitHub |
| **Report** | Allure 3, grouped by module and user story. On GitHub it can be downloaded from the run as `allure-report` |
| **Evidence for failed tests** | The failed step, the error, a screenshot and a Playwright trace |

**When a test fails**
1. Open the Allure report and find the step that failed.
2. Check the screenshot and trace to see what the page showed.
3. Rerun the failed tests with `npm run test:failed`. If a test passes now, the demo was probably slow or its data changed.
4. If it fails again, repeat the steps by hand to decide whether it is a bug in OrangeHRM or a problem in the test.
