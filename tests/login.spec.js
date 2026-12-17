import { test, expect } from '../fixtures/baseFixture.js';
import data from '../test-data/loginData.json' with { type: 'json' };

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
  });

  test('TC_LOGIN_001 - Valid credentials open Dashboard', async ({ loginPage, page }) => {
    await loginPage.login();
    await expect(page).toHaveURL(/dashboard\/index/);
  });

  const invalidCases = [
    ['002', 'invalid username', data.invalidUser, process.env.ORANGEHRM_PASSWORD],
    ['003', 'invalid password', process.env.ORANGEHRM_USERNAME, data.invalidPassword],
    ['004', 'both credentials invalid', data.invalidUser, data.invalidPassword],
  ];
  for (const [id, description, username, password] of invalidCases) {
    test('TC_LOGIN_' + id + ' - Reject ' + description, async ({ loginPage }) => {
      await loginPage.login(username, password);
      await expect(loginPage.error).toBeVisible();
    });
  }

  const emptyCases = [
    ['005', ['username']], ['006', ['password']], ['007', ['username', 'password']],
  ];
  for (const [id, fields] of emptyCases) {
    test('TC_LOGIN_' + id + ' - Require ' + fields.join(' and '), async ({ loginPage, page }) => {
      await loginPage.login(fields.includes('username') ? '' : undefined, fields.includes('password') ? '' : undefined);
      await expect(page.getByText(data.required, { exact: true })).toHaveCount(fields.length);
      for (const field of fields) {
        await expect(loginPage[field]).toHaveClass(/input--error/);
      }
    });
  }

  test('TC_LOGIN_008 - Mask entered password', async ({ loginPage }) => {
    await loginPage.password.fill(data.invalidPassword);
    await expect(loginPage.password).toHaveAttribute('type', 'password');
  });

  test('TC_LOGIN_009 - Logout returns to login form', async ({ loginPage, dashboard }) => {
    await loginPage.login();
    await dashboard.signOut();
    await expect(loginPage.submit).toBeVisible();
  });

  test('TC_LOGIN_010 - Open password reset page', async ({ loginPage, page }) => {
    await loginPage.forgot.click();
    await expect(page.getByRole('heading', { name: 'Reset Password' })).toBeVisible();
  });
});
