import { test, expect } from '../fixtures/baseFixture.js';
import { submitEmptyForm } from '../pages/form.js';
import data from '../test-data/loginData.json' with { type: 'json' };

test.describe('Administration', () => {
  test.beforeEach(async ({ loginPage, dashboard, admin }) => {
    await loginPage.signIn();
    await dashboard.openModule('Admin');
    await admin.rows.first().waitFor();
  });

  test('TC_ADMIN_001 - Open System Users', async ({ admin, page }) => {
    await expect(page).toHaveURL(/admin\/viewSystemUsers/);
    await expect(admin.heading).toBeVisible();
  });

  test('TC_ADMIN_002 - List usernames and roles', async ({ page }) => {
    for (const name of [/Username/, /User Role/]) {
      await expect(page.getByRole('columnheader', { name })).toBeVisible();
    }
  });

  test('TC_ADMIN_003 - Find signed-in username', async ({ admin }) => {
    await admin.findUser(process.env.ORANGEHRM_USERNAME);
    await expect(admin.rows).toHaveCount(1);
    await expect(admin.rows.getByRole('cell').nth(1)).toHaveText(process.env.ORANGEHRM_USERNAME);
  });

  test('TC_ADMIN_004 - No match for unknown username', async ({ admin, page }) => {
    await admin.findUser(data.invalidUser);
    await expect(page.getByText('No Records Found').first()).toBeVisible();
    await expect(admin.rows).toHaveCount(0);
  });

  for (const [id, label, value, column] of [['005', 'User Role', 'Admin', 2], ['006', 'Status', 'Enabled', 4]]) {
    test('TC_ADMIN_' + id + ' - Filter by ' + label, async ({ admin }) => {
      await admin.filterBy(label, value);
      await expect(admin.rows.first()).toBeVisible();
      for (const row of await admin.rows.all()) {
        await expect(row.getByRole('cell').nth(column)).toHaveText(value);
      }
    });
  }

  test('TC_ADMIN_007 - Reset username and restore results', async ({ admin }) => {
    await admin.findUser(data.invalidUser);
    await expect(admin.rows).toHaveCount(0);
    await admin.reset.click();
    await expect(admin.username).toHaveValue('');
    await expect(admin.rows.first()).toBeVisible();
  });

  test('TC_ADMIN_008 - Require fields on Add User', async ({ page }) => {
    await submitEmptyForm(page);
    await expect(page.getByText(data.required, { exact: true })).toHaveCount(5);
  });
});
