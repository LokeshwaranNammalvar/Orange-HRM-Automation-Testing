import { test, expect } from '../fixtures/baseFixture.js';

test.describe('Dashboard', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.signIn();
  });

  test('TC_DASH_001 - Login redirects to dashboard', async ({ page }) => {
    await expect(page).toHaveURL(/\/dashboard\/index$/);
  });

  test('TC_DASH_002 - Show Dashboard heading', async ({ dashboard }) => {
    await expect(dashboard.heading).toBeVisible();
  });

  test('TC_DASH_003 - Sidebar shows module links', async ({ page }) => {
    const sidebar = page.getByRole('navigation', { name: 'Sidepanel' });
    for (const name of ['Admin', 'PIM', 'Leave', 'My Info', 'Recruitment']) {
      await expect(sidebar.getByRole('link', { name, exact: true })).toBeVisible();
    }
  });

  test('TC_DASH_004 - Profile menu opens and closes', async ({ dashboard }) => {
    await dashboard.profile.click();
    await expect(dashboard.logout).toBeVisible();
    await dashboard.heading.click();
    await expect(dashboard.logout).toBeHidden();
  });

  test('TC_DASH_005 - Show dashboard widgets', async ({ page }) => {
    for (const name of ['Time at Work', 'My Actions', 'Quick Launch']) {
      await expect(page.getByText(name, { exact: true })).toBeVisible();
    }
  });

  test('TC_DASH_006 - Quick Launch opens Leave List', async ({ dashboard, page }) => {
    await dashboard.leaveShortcut.click();
    await expect(page.getByRole('heading', { name: 'Leave List' })).toBeVisible();
  });
});
