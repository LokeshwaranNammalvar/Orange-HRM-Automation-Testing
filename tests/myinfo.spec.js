import { test, expect } from '../fixtures/baseFixture.js';

test.describe('My Info', () => {
  test.beforeEach(async ({ loginPage, dashboard }) => {
    await loginPage.signIn();
    await dashboard.openModule('My Info');
  });

  test('TC_INFO_001 - Open own employee profile', async ({ page }) => {
    await expect(page).toHaveURL(/pim\/viewPersonalDetails\/empNumber\/\d+/);
  });

  test('TC_INFO_002 - Show personal details and employee name', async ({ myInfo }) => {
    await expect(myInfo.personal).toBeVisible();
    await expect(myInfo.firstName).toHaveValue(/\S/);
    await expect(myInfo.lastName).toHaveValue(/\S/);
  });

  const tabs = [
    ['003', 'Contact Details', 'contactDetails', 'Contact Details'],
    ['004', 'Emergency Contacts', 'viewEmergencyContacts', 'Assigned Emergency Contacts'],
    ['005', 'Dependents', 'viewDependents', 'Assigned Dependents'],
    ['006', 'Job', 'viewJobDetails', 'Job Details'],
  ];
  for (const [id, tab, route, heading] of tabs) {
    test('TC_INFO_' + id + ' - Open ' + tab, async ({ page, myInfo }) => {
      await myInfo.openTab(tab);
      await expect(page).toHaveURL(new RegExp('/pim/' + route + '/empNumber/'));
      await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible();
    });
  }
});
