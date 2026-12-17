# OrangeHRM Automation Testing

Functional UI tests for the [OrangeHRM public demo](https://opensource-demo.orangehrmlive.com/web/index.php/auth/login), written in JavaScript with Playwright Test. Chromium runs headless with one worker by default. Each test starts with a fresh browser context.

## Getting started

Install Git, Node.js 22.12 or newer and npm. Open a terminal in VS Code or use your usual shell.

```sh
git clone https://github.com/LokeshwaranNammalvar/Orange-HRM-Automation-Testing.git
cd Orange-HRM-Automation-Testing
npm ci
npx playwright install chromium
```

Copy `.env.example` to `.env` in the project root. Set `ORANGEHRM_USERNAME` and `ORANGEHRM_PASSWORD` to the demo credentials displayed on the login page. Use only the public demo account. Environment variables set in your shell take priority over the file.

### Why the login form may show Required

Cases TC_LOGIN_005 through TC_LOGIN_007 intentionally submit one or both fields empty. To watch a successful login alone, run `npx playwright test tests/login.spec.js -g TC_LOGIN_001 --headed`.

If a setting is missing or blank, check that the file is named `.env` (not `.env.txt`) beside `playwright.config.js`. Fill both values using the public login page. Check for shell variables overriding the file and restart any open Playwright UI session after editing it.

## Running tests

| Command | Purpose |
| --- | --- |
| `npm test` | Run the complete suite |
| `npm run test:headed` | Watch Chromium |
| `npm run test:debug` | Step through tests in Playwright Inspector |
| `npm run test:ui` | Select and run cases interactively |
| `npx playwright test tests/login.spec.js` | Run one module |
| `npx playwright test -g TC_PIM_003` | Run one case by ID |
| `npx playwright test --list` | Check discovery without opening the application |
| `npm run report` | Open the most recent HTML report |

Open a failed case in the report to see the failing step, expected and actual values, screenshot and trace. Reports live in `playwright-report/` and raw artifacts in `test-results/`. Keep these private because traces can contain form values and session data. A new run replaces previous results.

## How the project works

- `pages/` contains one class per module. The shared `form.js` file handles repeated field, dropdown and search actions.
- `fixtures/baseFixture.js` creates page objects for each test with `test.extend()`.
- `tests/` contains the seven spec files. Setup hooks log in and navigate, while tests assert visible behavior.
- `test-data/` holds JSON inputs. `utils/dataGenerator.js` creates a unique employee ID and surname.
- `playwright.config.js` loads the local environment and sets browser, timeout and report options.

To follow a test end to end, start with `TC_ADMIN_003` in `tests/admin.spec.js`. The setup opens Admin, `AdminPage.findUser()` fills the username and submits the form, and the test checks that exactly one matching user appears.

## Coverage

| Module | Cases | Checks |
| --- | ---: | --- |
| Login | 10 | Credentials, required fields, masking, logout and reset navigation |
| Dashboard | 6 | Landing page, sidebar, profile menu, widgets and Quick Launch |
| Admin | 8 | Users, filters, reset and blank Add User validation |
| PIM | 10 | Employee list, ID search, reset, creation, details, validation, update and deletion |
| Leave | 6 | List, date range, status, search and reset |
| My Info | 6 | Personal details, contacts, dependents and job tabs |
| Recruitment | 7 | Candidates, status, reset, vacancies and required fields |

## Execution summary

The final Chromium run passed all 53 cases in 4.7 minutes with two workers, zero failures and zero skips. Run `npm test -- --workers=2` to use the same worker count. The cloud test machine required a local TLS certificate exception for this demo. Normal certificate verification is enabled by default.

## Public demo limitations

- Shared records, account settings and availability change. The employee and candidate searches use current rows. These tests need populated lists. The recruitment status test expects at least one candidate with the selected status.
- Leave searches can return no records. The date test uses the displayed start date as both endpoints. The status test checks the selected filters and verifies each visible result against the selected statuses. An empty list provides no rows to check.
- Admin and My Info tests never save changes. The PIM creation, details, update and delete tests each create their own temporary employee. Cleanup checks both the generated ID and surname before deleting a row. If a run is interrupted or the demo is unavailable, check the trace for the generated values before attempting manual cleanup.
- No real email is sent by the password reset navigation test. It stops at the reset form.
