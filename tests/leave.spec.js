import { test, expect } from '../fixtures/baseFixture.js';

test.describe('Leave', () => {
  test.beforeEach(async ({ loginPage, dashboard, leave }) => {
    await loginPage.signIn();
    await dashboard.openModule('Leave');
    await expect(leave.from).toHaveValue(/\d/);
    await expect(leave.to).toHaveValue(/\d/);
    await expect(leave.statuses).toContainText('Pending Approval');
    await leave.result.waitFor();
  });

  test('TC_LEAVE_001 - Open Leave List', async ({ page, leave }) => {
    await expect(page).toHaveURL(/leave\/viewLeaveList/);
    await expect(leave.heading).toBeVisible();
  });

  test('TC_LEAVE_002 - Show leave dates and status columns', async ({ page }) => {
    for (const name of ['Date', 'Employee Name', 'Status']) {
      await expect(page.getByRole('columnheader', { name, exact: true })).toBeVisible();
    }
  });

  test('TC_LEAVE_003 - Search a single day', async ({ leave, page }) => {
    const start = await leave.selectSingleDay();
    await leave.search();
    await expect(leave.to).toHaveValue(start);
    await expect(leave.result).toBeVisible();
    for (const row of await page.getByRole('row').filter({ has: page.getByRole('cell') }).all()) {
      await expect(row.getByRole('cell').nth(1)).toContainText(start);
    }
  });

  test('TC_LEAVE_004 - Include scheduled leave', async ({ leave }) => {
    await leave.addStatus('Scheduled');
    await leave.search();
    await expect(leave.statuses).toContainText('Scheduled');
    await expect(leave.result).toBeVisible();
  });

  test('TC_LEAVE_005 - Search returns leave rows or an empty result', async ({ leave, page }) => {
    await leave.search();
    await expect(leave.result).toHaveText(/^(No Records Found|\(\d+\) Records? Found)$/);
    const rows = page.getByRole('row').filter({ has: page.getByRole('cell') });
    if ((await leave.result.innerText()).includes('No Records')) {
      await expect(rows).toHaveCount(0);
    } else {
      await expect(rows.first()).toBeVisible();
    }
  });

  test('TC_LEAVE_006 - Reset status and date filters', async ({ leave }) => {
    const original = await leave.to.inputValue();
    await leave.addStatus('Scheduled');
    await expect(leave.statuses).toContainText('Scheduled');
    const start = await leave.selectSingleDay();
    await expect(leave.to).toHaveValue(start);
    await leave.reset.click();
    await expect(leave.to).toHaveValue(original);
    await expect(leave.statuses).toHaveText('Pending Approval');
  });
});
