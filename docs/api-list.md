# OrangeHRM API list

All **283 API addresses** in OrangeHRM 5.9.1, the version the demo site runs.

- **Source:** the `routes.yaml` files in [OrangeHRM's public source code](https://github.com/orangehrm/orangehrm/tree/v5.9.1/src/plugins)
- **Checked on:** 2026-12-24, by comparing the list with the requests the demo's own pages send

## How the API works

**Base address:** `https://opensource-demo.orangehrmlive.com/web/index.php`

Add a path from this list to it, for example `/web/index.php/api/v2/pim/employees`.

| Method | Meaning |
|---|---|
| `GET` | Read data |
| `POST` | Create |
| `PUT` | Update |
| `DELETE` | Delete |

- **Login is needed.** Without it, `/pim/employees` answers `401` with "Session expired". The API uses the same session cookie as the website.
- **`{...}` is a value you fill in**, such as `{empNumber}` in `/pim/employees/{empNumber}`.
- **`empNumber` is not the Employee Id on the page.** It is OrangeHRM's internal number for the employee.
- **Lists** answer with `data` (the records) and `meta` (for example `total`). Many accept `limit` and `offset`.
- **`422`** means a parameter is missing or not accepted. **`501`** means the address exists but that method isn't available.
- A method in this list comes from the route file. It has not been tried on the demo unless the next section says so.

## APIs behind this project's tests

| User story | Method | Path (after `/api/v2`) | Seen working on the demo |
|---|---|---|---|
| US-05 Dashboard | `GET` | `/dashboard/shortcuts` | Yes |
| US-05 Dashboard | `GET` | `/dashboard/employees/time-at-work` | Yes |
| US-05 Dashboard | `GET` | `/dashboard/employees/action-summary` | Yes |
| US-07 Add a system user | `POST` | `/admin/users` | Not checked |
| US-08 Search system users | `GET` | `/admin/users` | Yes |
| US-09 Edit a system user | `PUT` | `/admin/users/{id}` | Not checked |
| US-09 Delete a system user | `DELETE` | `/admin/users` | Not checked |
| US-10 Add an employee | `POST` | `/pim/employees` | Yes |
| US-11 Search employees | `GET` | `/pim/employees` | Yes |
| US-12 Edit personal details | `PUT` | `/pim/employees/{empNumber}/personal-details` | Not checked |
| US-12 Edit job details | `PUT` | `/pim/employees/{empNumber}/job-details` | Not checked |
| US-12 Upload a picture | `PUT` | `/pim/employees/{empNumber}/picture` | Not checked |
| US-13 Delete an employee | `DELETE` | `/pim/employees` | Yes |
| US-14 Add an entitlement | `POST` | `/leave/leave-entitlements` | Not checked |
| US-14 Assign leave | `POST` | `/leave/employees/leave-requests` | Not checked |
| US-15 View the leave list | `GET` | `/leave/employees/leave-requests` | Yes |
| US-16 Add a candidate | `POST` | `/recruitment/candidates` | Not checked |
| US-16 Delete a candidate | `DELETE` | `/recruitment/candidates` | Not checked |
| US-17 Update contact details | `PUT` | `/pim/employee/{empNumber}/contact-details` | Not checked |
| US-18 Find a colleague | `GET` | `/directory/employees` | Yes |

### Example: add and delete an employee

These are the requests the website sent during one of our tests.

`POST /api/v2/pim/employees`

```json
{
  "firstName": "QaEmp1798115646024",
  "middleName": "",
  "lastName": "Auto",
  "empPicture": null,
  "employeeId": "E115646024"
}
```

`DELETE /api/v2/pim/employees`, where the number is the `empNumber`:

```json
{ "ids": [239] }
```

**Take care on the shared demo:** only change or delete records your own test created, and never touch the `Admin` user.

## Contents

| Module | Addresses |
|---|---|
| [PIM (employees)](#pim-employees) | 59 |
| [Admin](#admin) | 50 |
| [Leave](#leave) | 29 |
| [Recruitment](#recruitment) | 28 |
| [Directory](#directory) | 2 |
| [Dashboard](#dashboard) | 7 |
| [Authentication](#authentication) | 1 |
| [Time](#time) | 27 |
| [Attendance](#attendance) | 12 |
| [Performance](#performance) | 19 |
| [Claim](#claim) | 14 |
| [Buzz](#buzz) | 12 |
| [Maintenance](#maintenance) | 3 |
| [Core](#core) | 4 |
| [OAuth clients](#oauth-clients) | 2 |
| [Corporate branding](#corporate-branding) | 2 |
| [LDAP](#ldap) | 3 |
| [Social login (OpenID)](#social-login-openid) | 2 |
| [Workspace notifications](#workspace-notifications) | 5 |
| [Mobile](#mobile) | 1 |
| [System check](#system-check) | 1 |

## PIM (employees)

| Methods | Path | About |
|---|---|---|
| `POST` | `/api/v2/pim/csv-import` | Employee CSV Import |
| `GET` `POST` `DELETE` | `/api/v2/pim/custom-fields` | Custom Field |
| `GET` `PUT` | `/api/v2/pim/custom-fields/{id}` | Custom Field |
| `GET` `PUT` | `/api/v2/pim/employee/{empNumber}/contact-details` | Employee Contact Details |
| `GET` `POST` `DELETE` | `/api/v2/pim/employees` | Employee |
| `GET` | `/api/v2/pim/employees/count` | Employee Count |
| `GET` `PUT` | `/api/v2/pim/employees/{empNumber}` | Employee |
| `GET` | `/api/v2/pim/employees/{empNumber}/contact-details/validation/other-emails` | Validation Employee Other Email |
| `GET` | `/api/v2/pim/employees/{empNumber}/contact-details/validation/work-emails` | Validation Employee Email |
| `GET` `PUT` | `/api/v2/pim/employees/{empNumber}/custom-fields` | Employee Custom Field |
| `GET` `POST` `DELETE` | `/api/v2/pim/employees/{empNumber}/dependents` | Employee Dependent |
| `GET` `PUT` | `/api/v2/pim/employees/{empNumber}/dependents/{id}` | Employee Dependent |
| `GET` `POST` `DELETE` | `/api/v2/pim/employees/{empNumber}/educations` | Employee Education |
| `GET` `PUT` | `/api/v2/pim/employees/{empNumber}/educations/{id}` | Employee Education |
| `GET` `POST` `DELETE` | `/api/v2/pim/employees/{empNumber}/emergency-contacts` | Emp Emergency Contact |
| `GET` `PUT` | `/api/v2/pim/employees/{empNumber}/emergency-contacts/{id}` | Emp Emergency Contact |
| `GET` `PUT` | `/api/v2/pim/employees/{empNumber}/employment-contract` | Employment Contract |
| `GET` `POST` `DELETE` | `/api/v2/pim/employees/{empNumber}/immigrations` | Employee Immigration Record |
| `GET` `PUT` | `/api/v2/pim/employees/{empNumber}/immigrations/{id}` | Employee Immigration Record |
| `GET` `PUT` | `/api/v2/pim/employees/{empNumber}/job-details` | Employee Job Detail |
| `GET` `POST` `DELETE` | `/api/v2/pim/employees/{empNumber}/languages` | Employee Language |
| `GET` `POST` `DELETE` | `/api/v2/pim/employees/{empNumber}/languages/allowed` | Employee Allowed Language |
| `GET` `PUT` | `/api/v2/pim/employees/{empNumber}/languages/{languageId}/fluencies/{fluencyId}` | Employee Language |
| `GET` `POST` `DELETE` | `/api/v2/pim/employees/{empNumber}/licenses` | Employee License |
| `GET` `POST` `DELETE` | `/api/v2/pim/employees/{empNumber}/licenses/allowed` | Employee Allowed License |
| `GET` `PUT` | `/api/v2/pim/employees/{empNumber}/licenses/{id}` | Employee License |
| `GET` `POST` `DELETE` | `/api/v2/pim/employees/{empNumber}/memberships` | Employee Membership |
| `GET` `PUT` | `/api/v2/pim/employees/{empNumber}/memberships/{id}` | Employee Membership |
| `GET` `PUT` | `/api/v2/pim/employees/{empNumber}/personal-details` | Employee Personal Detail |
| `GET` `PUT` | `/api/v2/pim/employees/{empNumber}/picture` | Employee Picture |
| `GET` | `/api/v2/pim/employees/{empNumber}/report-to/allowed` | Employee Allowed Report To Employee |
| `GET` `POST` `DELETE` | `/api/v2/pim/employees/{empNumber}/salary-components` | Employee Salary Component |
| `GET` `PUT` | `/api/v2/pim/employees/{empNumber}/salary-components/{id}` | Employee Salary Component |
| `GET` `POST` `DELETE` | `/api/v2/pim/employees/{empNumber}/screen/{screen}/attachments` | Employee Attachment |
| `GET` `PUT` | `/api/v2/pim/employees/{empNumber}/screen/{screen}/attachments/{id}` | Employee Attachment |
| `GET` `POST` `DELETE` | `/api/v2/pim/employees/{empNumber}/skills` | Employee Skill |
| `GET` `POST` `DELETE` | `/api/v2/pim/employees/{empNumber}/skills/allowed` | Employee Allowed Skill |
| `GET` `PUT` | `/api/v2/pim/employees/{empNumber}/skills/{id}` | Employee Skill |
| `GET` `POST` `DELETE` | `/api/v2/pim/employees/{empNumber}/subordinates` | Employee Subordinate |
| `GET` `PUT` | `/api/v2/pim/employees/{empNumber}/subordinates/{id}` | Employee Subordinate |
| `GET` `POST` `DELETE` | `/api/v2/pim/employees/{empNumber}/supervisors` | Employee Supervisor |
| `GET` `PUT` | `/api/v2/pim/employees/{empNumber}/supervisors/{id}` | Employee Supervisor |
| `GET` `PUT` | `/api/v2/pim/employees/{empNumber}/tax-exemption` | Emp Us Tax Exemption |
| `GET` `POST` `DELETE` | `/api/v2/pim/employees/{empNumber}/terminations` | Employee Termination |
| `GET` `PUT` | `/api/v2/pim/employees/{empNumber}/terminations/{id}` | Employee Termination |
| `GET` `POST` `DELETE` | `/api/v2/pim/employees/{empNumber}/work-experiences` | Employee Work Experience |
| `GET` `PUT` | `/api/v2/pim/employees/{empNumber}/work-experiences/{id}` | Employee Work Experience |
| `GET` | `/api/v2/pim/employees/{empNumber}/work-shift` | Employee Work Shift |
| `GET` | `/api/v2/pim/myself` | My Info |
| `GET` `PUT` | `/api/v2/pim/optional-field` | Optional Field |
| `GET` `POST` `DELETE` | `/api/v2/pim/reporting-methods` | Reporting Method Configuration |
| `GET` `PUT` | `/api/v2/pim/reporting-methods/{id}` | Reporting Method Configuration |
| `GET` | `/api/v2/pim/reports` | Pim Report |
| `GET` | `/api/v2/pim/reports/data` | Pim Report Data |
| `GET` `POST` `DELETE` | `/api/v2/pim/reports/defined` | Pim Defined Report |
| `GET` `PUT` | `/api/v2/pim/reports/defined/{id}` | Pim Defined Report |
| `GET` `POST` `DELETE` | `/api/v2/pim/termination-reasons` | Termination Reason Configuration |
| `GET` `PUT` | `/api/v2/pim/termination-reasons/{id}` | Termination Reason Configuration |
| `PUT` | `/api/v2/pim/update-password` | Update Password |

## Admin

| Methods | Path | About |
|---|---|---|
| `GET` `POST` `DELETE` | `/api/v2/admin/educations` | Education |
| `GET` `PUT` | `/api/v2/admin/educations/{id}` | Education |
| `GET` `PUT` | `/api/v2/admin/email-configuration` | Email Configuration |
| `GET` | `/api/v2/admin/email-subscriptions` | Email Subscription |
| `GET` `POST` `DELETE` | `/api/v2/admin/email-subscriptions/{emailSubscriptionId}/subscribers` | Email Subscriber |
| `GET` `PUT` | `/api/v2/admin/email-subscriptions/{emailSubscriptionId}/subscribers/{id}` | Email Subscriber |
| `PUT` | `/api/v2/admin/email-subscriptions/{id}` | Email Subscription |
| `GET` `POST` `DELETE` | `/api/v2/admin/employment-statuses` | Employment Status |
| `GET` `PUT` | `/api/v2/admin/employment-statuses/{id}` | Employment Status |
| `GET` | `/api/v2/admin/i18n/groups` | I18 N Group |
| `GET` `DELETE` | `/api/v2/admin/i18n/languages` | I18 N Language |
| `GET` `PUT` | `/api/v2/admin/i18n/languages/{id}` | I18 N Language |
| `POST` | `/api/v2/admin/i18n/languages/{languageId}/import` | I18 N Translation Import |
| `GET` | `/api/v2/admin/i18n/languages/{languageId}/translations` | I18 N Translation |
| `PUT` | `/api/v2/admin/i18n/languages/{languageId}/translations/bulk` | I18 N Translation Bulk |
| `GET` | `/api/v2/admin/i18n/languages/{languageId}/translations/errors` | I18 N Import Error |
| `GET` | `/api/v2/admin/i18n/translation/{langStringId}/validate` | I18 N Translation Validation |
| `GET` `POST` `DELETE` | `/api/v2/admin/job-categories` | Job Category |
| `GET` `PUT` | `/api/v2/admin/job-categories/{id}` | Job Category |
| `GET` `POST` `DELETE` | `/api/v2/admin/job-titles` | Job Title |
| `GET` `PUT` | `/api/v2/admin/job-titles/{id}` | Job Title |
| `GET` `PUT` `DELETE` | `/api/v2/admin/job-titles/{jobTitleId}/specification` | Job Specification |
| `GET` `POST` `DELETE` | `/api/v2/admin/languages` | Language |
| `GET` `PUT` | `/api/v2/admin/languages/{id}` | Language |
| `GET` `POST` `DELETE` | `/api/v2/admin/licenses` | License |
| `GET` `PUT` | `/api/v2/admin/licenses/{id}` | License |
| `GET` `PUT` | `/api/v2/admin/localization` | Localization |
| `GET` `POST` `DELETE` | `/api/v2/admin/locations` | Location |
| `GET` `PUT` | `/api/v2/admin/locations/{id}` | Location |
| `GET` `POST` `DELETE` | `/api/v2/admin/memberships` | Membership |
| `GET` `PUT` | `/api/v2/admin/memberships/{id}` | Membership |
| `GET` `PUT` | `/api/v2/admin/modules` | Modules |
| `GET` `POST` `DELETE` | `/api/v2/admin/nationalities` | Nationality |
| `GET` `PUT` | `/api/v2/admin/nationalities/{id}` | Nationality |
| `GET` `PUT` | `/api/v2/admin/organization` | Organization |
| `GET` `POST` `DELETE` | `/api/v2/admin/pay-grades` | Pay Grade |
| `GET` `PUT` | `/api/v2/admin/pay-grades/{id}` | Pay Grade |
| `GET` `POST` `DELETE` | `/api/v2/admin/pay-grades/{payGradeId}/currencies` | Pay Grade Currency |
| `GET` | `/api/v2/admin/pay-grades/{payGradeId}/currencies/allowed` | Pay Grade Allowed Currency |
| `GET` `PUT` | `/api/v2/admin/pay-grades/{payGradeId}/currencies/{id}` | Pay Grade Currency |
| `GET` `POST` `DELETE` | `/api/v2/admin/skills` | Skill |
| `GET` `PUT` | `/api/v2/admin/skills/{id}` | Skill |
| `GET` `POST` | `/api/v2/admin/subunits` | Subunit |
| `GET` `PUT` `DELETE` | `/api/v2/admin/subunits/{id}` | Subunit |
| `GET` `POST` `DELETE` | `/api/v2/admin/users` | User |
| `GET` `PUT` | `/api/v2/admin/users/{id}` | User |
| `GET` | `/api/v2/admin/validation/user-name` | Validation User Name |
| `GET` `POST` `DELETE` | `/api/v2/admin/work-shifts` | Work Shift |
| `GET` | `/api/v2/admin/work-shifts/employees` | Work Shift Employee |
| `GET` `PUT` | `/api/v2/admin/work-shifts/{id}` | Work Shift |

## Leave

| Methods | Path | About |
|---|---|---|
| `GET` | `/api/v2/leave/employees/leave-balances` | Employee Leave Balance |
| `GET` | `/api/v2/leave/employees/leave-entitlements` | Employee Leave Entitlement |
| `GET` `POST` `DELETE` | `/api/v2/leave/employees/leave-requests` | Employee Leave Request |
| `PUT` | `/api/v2/leave/employees/leave-requests/bulk` | Employee Bulk Leave Request |
| `GET` `PUT` | `/api/v2/leave/employees/leave-requests/{leaveRequestId}` | Employee Leave Request |
| `GET` | `/api/v2/leave/employees/leaves` | Employee Leave |
| `GET` | `/api/v2/leave/employees/{empNumber}/leave-entitlements` | Employee Leave Entitlement |
| `GET` `POST` `DELETE` | `/api/v2/leave/holidays` | Holiday |
| `GET` `PUT` | `/api/v2/leave/holidays/{id}` | Holiday |
| `GET` | `/api/v2/leave/leave-balance/leave-type/{leaveTypeId}` | Leave Balance |
| `GET` `POST` `DELETE` | `/api/v2/leave/leave-entitlements` | Leave Entitlement |
| `GET` `PUT` | `/api/v2/leave/leave-entitlements/{id}` | Leave Entitlement |
| `GET` | `/api/v2/leave/leave-entitlements/{id}/validation/entitlements` | Validation Leave Entitlement Value |
| `GET` `PUT` | `/api/v2/leave/leave-period` | Leave Period |
| `GET` | `/api/v2/leave/leave-periods` | Leave Period |
| `GET` `POST` `DELETE` | `/api/v2/leave/leave-requests` | My Leave Request |
| `GET` `PUT` | `/api/v2/leave/leave-requests/{leaveRequestId}` | My Leave Request |
| `GET` `POST` | `/api/v2/leave/leave-requests/{leaveRequestId}/leave-comments` | Leave Request Comment |
| `GET` | `/api/v2/leave/leave-requests/{leaveRequestId}/leaves` | Leave |
| `GET` `POST` `DELETE` | `/api/v2/leave/leave-types` | Leave Type |
| `GET` `POST` `DELETE` | `/api/v2/leave/leave-types/eligible` | Eligible Leave Type |
| `GET` `PUT` | `/api/v2/leave/leave-types/{id}` | Leave Type |
| `PUT` | `/api/v2/leave/leaves/bulk` | Bulk Leave |
| `PUT` | `/api/v2/leave/leaves/{leaveId}` | Leave |
| `GET` `POST` | `/api/v2/leave/leaves/{leaveId}/leave-comments` | Leave Comment |
| `GET` | `/api/v2/leave/overlap-leaves` | Leave Overlap |
| `GET` | `/api/v2/leave/reports` | Leave Report |
| `GET` | `/api/v2/leave/reports/data` | Leave Report Data |
| `GET` `PUT` | `/api/v2/leave/workweek` | Work Week |

## Recruitment

| Methods | Path | About |
|---|---|---|
| `POST` | `/api/v2/recruitment/candidate/attachments` | Candidate Attachment |
| `GET` `PUT` | `/api/v2/recruitment/candidate/{candidateId}/attachment` | Candidate Attachment |
| `GET` `POST` `DELETE` | `/api/v2/recruitment/candidates` | Candidate |
| `GET` | `/api/v2/recruitment/candidates/statuses` | Candidate Status |
| `GET` | `/api/v2/recruitment/candidates/{candidateId}/actions/allowed` | Candidate Allowed Action |
| `PUT` | `/api/v2/recruitment/candidates/{candidateId}/hire` | Candidate Hiring |
| `GET` | `/api/v2/recruitment/candidates/{candidateId}/history` | Candidate History |
| `GET` `PUT` | `/api/v2/recruitment/candidates/{candidateId}/history/{historyId}` | Candidate History |
| `GET` `PUT` | `/api/v2/recruitment/candidates/{candidateId}/interviews/{interviewId}` | Candidate Interview Scheduling |
| `PUT` | `/api/v2/recruitment/candidates/{candidateId}/interviews/{interviewId}/fail` | Candidate Marking Interview Fail |
| `PUT` | `/api/v2/recruitment/candidates/{candidateId}/interviews/{interviewId}/pass` | Candidate Marking Interview Pass |
| `PUT` | `/api/v2/recruitment/candidates/{candidateId}/job/decline` | Candidate Offer Declining |
| `PUT` | `/api/v2/recruitment/candidates/{candidateId}/job/offer` | Candidate Job Offering |
| `PUT` | `/api/v2/recruitment/candidates/{candidateId}/reject` | Candidate Rejection |
| `POST` | `/api/v2/recruitment/candidates/{candidateId}/shedule-interview` | Candidate Interview Scheduling |
| `PUT` | `/api/v2/recruitment/candidates/{candidateId}/shortlist` | Candidate Shortlisting |
| `GET` `PUT` | `/api/v2/recruitment/candidates/{id}` | Candidate |
| `GET` | `/api/v2/recruitment/hiring-managers` | Hiring Manager |
| `GET` | `/api/v2/recruitment/interviewers` | Employee List |
| `GET` `POST` `DELETE` | `/api/v2/recruitment/interviews/{interviewId}/attachments` | Interview Attachment |
| `GET` `PUT` | `/api/v2/recruitment/interviews/{interviewId}/attachments/{attachmentId}` | Interview Attachment |
| `GET` | `/api/v2/recruitment/public/vacancies` | Recruitment public vacancies |
| `GET` | `/api/v2/recruitment/public/vacancies/{id}` | Recruitment public vacancy |
| `GET` `POST` `DELETE` | `/api/v2/recruitment/vacancies` | Vacancy |
| `GET` `PUT` | `/api/v2/recruitment/vacancies/{id}` | Vacancy |
| `GET` | `/api/v2/recruitment/vacancies/{vacancyId}/attachments` | Vacancy Attachment |
| `PUT` | `/api/v2/recruitment/vacancies/{vacancyId}/attachments/{attachmentId}` | Vacancy Attachment |
| `POST` `DELETE` | `/api/v2/recruitment/vacancy/attachments` | Vacancy Attachment |

## Directory

| Methods | Path | About |
|---|---|---|
| `GET` | `/api/v2/directory/employees` | Employee Directory |
| `GET` | `/api/v2/directory/employees/{empNumber}` | Employee Directory |

## Dashboard

| Methods | Path | About |
|---|---|---|
| `GET` `PUT` | `/api/v2/dashboard/config/employee-on-leave-today` | Employee On Leave Today Config |
| `GET` | `/api/v2/dashboard/employees/action-summary` | Employee Action Summary |
| `GET` | `/api/v2/dashboard/employees/leaves` | Employee On Leave |
| `GET` | `/api/v2/dashboard/employees/locations` | Employee Distribution By Location |
| `GET` | `/api/v2/dashboard/employees/subunit` | Employee Distribution By Subunit |
| `GET` | `/api/v2/dashboard/employees/time-at-work` | Employee Time At Work |
| `GET` | `/api/v2/dashboard/shortcuts` | Quick Launch |

## Authentication

| Methods | Path | About |
|---|---|---|
| `POST` | `/api/v2/auth/public/validation/password` | Password Strength Validation |

## Time

| Methods | Path | About |
|---|---|---|
| `GET` | `/api/v2/time/config/time-format` | Timesheet Time Format |
| `GET` `POST` `DELETE` | `/api/v2/time/customers` | Customer |
| `GET` `PUT` | `/api/v2/time/customers/{id}` | Customer |
| `GET` | `/api/v2/time/employees/timesheets/list` | Employee Timesheet List |
| `GET` `PUT` | `/api/v2/time/employees/timesheets/{timesheetId}/entries` | Employee Timesheet Item |
| `GET` `POST` | `/api/v2/time/employees/{empNumber}/timesheets` | Employee Timesheet |
| `PUT` | `/api/v2/time/employees/{empNumber}/timesheets/{id}` | Employee Timesheet |
| `GET` | `/api/v2/time/project-admins` | Project Admin |
| `GET` `POST` `DELETE` | `/api/v2/time/project/{projectId}/activities` | Project Activity |
| `GET` `PUT` | `/api/v2/time/project/{projectId}/activities/{id}` | Project Activity |
| `GET` `POST` `DELETE` | `/api/v2/time/projects` | Project |
| `GET` `PUT` | `/api/v2/time/projects/{id}` | Project |
| `GET` `POST` | `/api/v2/time/projects/{toProjectId}/activities/copy/{fromProjectId}` | Copy Project Activity |
| `GET` | `/api/v2/time/reports` | Time Report |
| `GET` | `/api/v2/time/reports/data` | Time Report Data |
| `GET` `PUT` | `/api/v2/time/time-sheet-period` | Time Config Period |
| `GET` `POST` | `/api/v2/time/timesheets` | My Timesheet |
| `GET` | `/api/v2/time/timesheets/default` | Default Timesheet |
| `PUT` | `/api/v2/time/timesheets/{id}` | My Timesheet |
| `GET` | `/api/v2/time/timesheets/{timesheetId}/action-logs` | Timesheet Action Log |
| `GET` `PUT` | `/api/v2/time/timesheets/{timesheetId}/entries` | My Timesheet Item |
| `PUT` | `/api/v2/time/timesheets/{timesheetId}/entries/comment` | Timesheet Comment |
| `GET` | `/api/v2/time/timesheets/{timesheetId}/entries/{id}/comment` | Timesheet Comment |
| `GET` | `/api/v2/time/validation/activity-name/{id}` | Validation Project Activity Name |
| `GET` | `/api/v2/time/validation/customer-name` | Validation Customer Name |
| `GET` | `/api/v2/time/validation/project-name` | Validate Project Name |
| `GET` | `/api/v2/time/validation/{timesheetId}/project-activity` | Timesheet Project Activity Unique Validation |

## Attendance

| Methods | Path | About |
|---|---|---|
| `GET` `PUT` | `/api/v2/attendance/configs` | Attendance Configuration |
| `GET` | `/api/v2/attendance/current-datetime` | Current Date Time |
| `GET` | `/api/v2/attendance/employees/summary` | Employee Attendance Summary |
| `GET` `POST` `PUT` `DELETE` | `/api/v2/attendance/employees/{empNumber}/records` | Employee Attendance Record |
| `GET` | `/api/v2/attendance/punch-in/overlaps` | Attendance Punch In Record Overlap |
| `GET` | `/api/v2/attendance/punch-out/overlaps` | Attendance Punch Out Record Overlap |
| `GET` `POST` `PUT` `DELETE` | `/api/v2/attendance/records` | My Attendance Record |
| `GET` | `/api/v2/attendance/records/latest` | Employee Latest Attendance Record |
| `GET` | `/api/v2/attendance/records/punch-in-overlaps` | Attendance Edit Punch In Record Overlap |
| `GET` | `/api/v2/attendance/records/punch-out-overlaps` | Attendance Edit Punch Out Record Overlap |
| `GET` `PUT` | `/api/v2/attendance/records/{id}` | Attendance Record |
| `GET` | `/api/v2/attendance/timezones` | Timezones |

## Performance

| Methods | Path | About |
|---|---|---|
| `GET` `POST` `DELETE` | `/api/v2/performance/config/trackers` | Performance Tracker |
| `GET` `PUT` | `/api/v2/performance/config/trackers/{id}` | Performance Tracker |
| `GET` | `/api/v2/performance/employees/reviews` | Review List |
| `GET` | `/api/v2/performance/employees/trackers` | Employee Tracker |
| `GET` | `/api/v2/performance/employees/trackers/{id}` | Employee Tracker |
| `GET` `POST` `DELETE` | `/api/v2/performance/kpis` | Kpi |
| `GET` `PUT` | `/api/v2/performance/kpis/{id}` | Kpi |
| `GET` `POST` `DELETE` | `/api/v2/performance/manage/reviews` | Performance Review |
| `GET` `PUT` | `/api/v2/performance/manage/reviews/{id}` | Performance Review |
| `GET` | `/api/v2/performance/reviews` | My Review |
| `GET` | `/api/v2/performance/reviews/{reviewId}/actions/allowed` | Performance Review Allowed Actions |
| `GET` `PUT` | `/api/v2/performance/reviews/{reviewId}/evaluation/employee` | Employee Evaluation |
| `GET` `PUT` | `/api/v2/performance/reviews/{reviewId}/evaluation/final` | Performance Review Final Evaluation |
| `GET` `PUT` | `/api/v2/performance/reviews/{reviewId}/evaluation/supervisor` | Supervisor Evaluation |
| `GET` | `/api/v2/performance/reviews/{reviewId}/kpis` | Review Kpi |
| `GET` `POST` `DELETE` | `/api/v2/performance/supervisors` | Review Employee Supervisor |
| `GET` | `/api/v2/performance/trackers` | My Tracker |
| `GET` | `/api/v2/performance/trackers/reviewers` | Performance Tracker Reviewer |
| `GET` `POST` `DELETE` | `/api/v2/performance/trackers/{trackerId}/logs` | Performance Tracker Log |

## Claim

| Methods | Path | About |
|---|---|---|
| `GET` | `/api/v2/claim/employees/requests` | Employee Claim Request |
| `POST` | `/api/v2/claim/employees/{empNumber}/requests` | Employee Claim Request |
| `GET` | `/api/v2/claim/employees/{empNumber}/requests/{id}` | Employee Claim Request |
| `GET` `POST` `DELETE` | `/api/v2/claim/events` | Claim Event |
| `GET` `PUT` | `/api/v2/claim/events/{id}` | Claim Event |
| `GET` `POST` `DELETE` | `/api/v2/claim/expenses/types` | Claim Expense Type |
| `GET` `PUT` | `/api/v2/claim/expenses/types/{id}` | Claim Expense Type |
| `GET` `POST` | `/api/v2/claim/requests` | My Claim Request |
| `GET` | `/api/v2/claim/requests/{id}` | My Claim Request |
| `GET` `PUT` | `/api/v2/claim/requests/{requestId}/action` | Claim Request Action |
| `GET` `POST` `DELETE` | `/api/v2/claim/requests/{requestId}/attachments` | Claim Attachment |
| `GET` `PUT` | `/api/v2/claim/requests/{requestId}/attachments/{id}` | Claim Attachment |
| `GET` `POST` `DELETE` | `/api/v2/claim/requests/{requestId}/expenses` | Claim Expense |
| `GET` `PUT` | `/api/v2/claim/requests/{requestId}/expenses/{id}` | Claim Expense |

## Buzz

| Methods | Path | About |
|---|---|---|
| `GET` | `/api/v2/buzz/anniversaries` | Employee Anniversary |
| `GET` `POST` `DELETE` | `/api/v2/buzz/comments/{commentId}/likes` | Buzz Like On Comment |
| `GET` | `/api/v2/buzz/feed` | Buzz Feed |
| `POST` | `/api/v2/buzz/posts` | Buzz Post |
| `GET` `PUT` | `/api/v2/buzz/posts/{id}` | Buzz Post |
| `GET` | `/api/v2/buzz/posts/{postId}/shares` | Buzz Post Share |
| `POST` | `/api/v2/buzz/shares` | Buzz Share |
| `PUT` `DELETE` | `/api/v2/buzz/shares/{id}` | Buzz Share |
| `GET` `POST` | `/api/v2/buzz/shares/{shareId}/comments` | Buzz Comment |
| `GET` `PUT` `DELETE` | `/api/v2/buzz/shares/{shareId}/comments/{commentId}` | Buzz Comment |
| `GET` `POST` `DELETE` | `/api/v2/buzz/shares/{shareId}/likes` | Buzz Like On Share |
| `GET` | `/api/v2/buzz/validation/links` | Buzz Video URL Validation |

## Maintenance

| Methods | Path | About |
|---|---|---|
| `GET` | `/api/v2/maintenance/candidates` | Purge Candidate |
| `DELETE` | `/api/v2/maintenance/candidates/purge` | Purge Candidate |
| `DELETE` | `/api/v2/maintenance/purge` | Purge Employee |

## Core

| Methods | Path | About |
|---|---|---|
| `GET` | `/api/v2/core/about` | About Organization |
| `GET` `POST` `DELETE` | `/api/v2/core/data-groups` | Data Group |
| `GET` | `/api/v2/core/public/version` | Version |
| `GET` | `/api/v2/core/validation/unique` | Validation Unique |

## OAuth clients

| Methods | Path | About |
|---|---|---|
| `GET` `POST` `DELETE` | `/api/v2/admin/oauth-clients` | O Auth Client |
| `GET` `PUT` | `/api/v2/admin/oauth-clients/{id}` | O Auth Client |

## Corporate branding

| Methods | Path | About |
|---|---|---|
| `GET` `PUT` `DELETE` | `/api/v2/admin/theme` | Theme |
| `POST` | `/api/v2/admin/theme/preview` | Preview Theme |

## LDAP

| Methods | Path | About |
|---|---|---|
| `GET` `PUT` | `/api/v2/admin/ldap-config` | LDAP Config |
| `POST` | `/api/v2/admin/ldap-test-connection` | LDAP Test Connection |
| `GET` `POST` | `/api/v2/admin/ldap/user-sync` | LDAP User Sync |

## Social login (OpenID)

| Methods | Path | About |
|---|---|---|
| `GET` `POST` `DELETE` | `/api/v2/auth/openid-providers` | Provider |
| `GET` `PUT` | `/api/v2/auth/openid-providers/{id}` | Provider |

## Workspace notifications

| Methods | Path | About |
|---|---|---|
| `GET` `PUT` | `/api/v2/admin/workspace-notification/config` | Workspace Notification Config |
| `GET` `POST` `DELETE` | `/api/v2/admin/workspace-notification/registrations` | Workspace Notification Registration |
| `POST` | `/api/v2/admin/workspace-notification/registrations/test` | Workspace Notification Test Webhook |
| `GET` `PUT` | `/api/v2/admin/workspace-notification/registrations/{id}` | Workspace Notification Registration |
| `POST` | `/api/v2/admin/workspace-notification/registrations/{id}/test` | Workspace Notification Test Webhook |

## Mobile

| Methods | Path | About |
|---|---|---|
| `GET` | `/api/v2/mobile/menus` | Menu Item |

## System check

| Methods | Path | About |
|---|---|---|
| `GET` | `/api/v2/core/system-check` | System Check |
