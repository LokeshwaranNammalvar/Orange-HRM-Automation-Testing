import { test, expect } from '../fixtures/baseFixture.js';

test.describe('Leave', () => {
  async function checkResults(leave) {
    await expect(leave.result).toHaveText(/^(No Records Found|\(\d+\) Records? Found)$/);
    if ((await leave.result.innerText()).includes('No Records')) {
      await expect(leave.rows).toHaveCount(0);
    } else {
      await expect(leave.rows.first()).toBeVisible();
    }
  }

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

  test('TC_LEAVE_003 - Search a single day', async ({ leave }) => {
    const start = await leave.selectSingleDay();
    await leave.search();
    await expect(leave.to).toHaveValue(start);
    await checkResults(leave);
    for (const row of await leave.rows.all()) {
      await expect(row.getByRole('cell').nth(1)).toContainText(start);
    }
  });

  test('TC_LEAVE_004 - Include scheduled leave', async ({ leave }) => {
    await leave.addStatus('Scheduled');
    await leave.search();
    await expect(leave.statuses).toContainText('Pending Approval');
    await expect(leave.statuses).toContainText('Scheduled');
    await checkResults(leave);
    for (const row of await leave.rows.all()) {
      await expect(row.getByRole('cell').nth(6)).toHaveText(/Pending Approval|Scheduled/);
    }
  });

  test('TC_LEAVE_005 - Search returns leave rows or an empty result', async ({ leave }) => {
    await leave.search();
    await checkResults(leave);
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
