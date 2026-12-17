import { test, expect } from '../fixtures/baseFixture.js';
import { newEmployee } from '../utils/dataGenerator.js';
import data from '../test-data/employeeData.json' with { type: 'json' };
import { submitEmptyForm } from '../pages/form.js';

test.describe('PIM', () => {
  test.beforeEach(async ({ loginPage, dashboard, pim }) => {
    await loginPage.signIn();
    await dashboard.openModule('PIM');
    await pim.rows.first().waitFor();
  });

  test.afterEach(async ({ pim }) => {
    if (pim.created) await pim.deleteCreated();
  });

  test('TC_PIM_001 - Open Employee Information', async ({ page, pim }) => {
    await expect(page).toHaveURL(/pim\/viewEmployeeList/);
    await expect(pim.heading).toBeVisible();
  });

  test('TC_PIM_002 - Show employee names in the list', async ({ page, pim }) => {
    await expect(page.getByRole('columnheader', { name: /Last Name/ })).toBeVisible();
    await expect(pim.rows.first().getByRole('cell').nth(3)).toHaveText(/\S/);
  });

  test('TC_PIM_003 - Find an employee by listed ID', async ({ pim }) => {
    const ids = await pim.rows.locator('[role=cell]:nth-child(2)').allInnerTexts();
    const id = ids.map(value => value.trim()).find(Boolean);
    expect(id).toBeTruthy();
    await pim.find(id);
    await expect(pim.rows).toHaveCount(1);
    await expect(pim.rows.getByRole('cell').nth(1)).toHaveText(id);
  });

  test('TC_PIM_004 - No employee for missing ID', async ({ pim }) => {
    await pim.find(data.missingId);
    await expect(pim.empty).toBeVisible();
    await expect(pim.rows).toHaveCount(0);
  });

  test('TC_PIM_005 - Reset ID search', async ({ pim }) => {
    await pim.find(data.missingId);
    await expect(pim.empty).toBeVisible();
    await pim.reset.click();
    await expect(pim.id).toHaveValue('');
    await expect(pim.rows.first()).toBeVisible();
  });

  test('TC_PIM_006 - Add employee and open profile', async ({ pim, page }) => {
    await pim.add(newEmployee());
    await expect(page).toHaveURL(/viewPersonalDetails\/empNumber\/\d+/);
    await expect(pim.details).toBeVisible();
  });

  test('TC_PIM_007 - Persist new employee details', async ({ pim, page }) => {
    const employee = newEmployee();
    await pim.add(employee);
    await page.reload();
    await expect(pim.id).toHaveValue(employee.id);
    await expect(pim.firstName).toHaveValue(employee.firstName);
    await expect(pim.lastName).toHaveValue(employee.lastName);
  });

  test('TC_PIM_008 - Require first and last names', async ({ page }) => {
    await submitEmptyForm(page);
    await expect(page.getByText('Required', { exact: true })).toHaveCount(2);
  });

  test('TC_PIM_009 - Update newly created employee', async ({ pim }) => {
    const employee = newEmployee();
    await pim.add(employee);
    await expect(pim.id).toHaveValue(employee.id);
    await expect(pim.lastName).toHaveValue(employee.lastName);
    await pim.updateFirstName(data.updatedFirstName);
    await expect(pim.firstName).toHaveValue(data.updatedFirstName);
  });

  test('TC_PIM_010 - Delete newly created employee', async ({ pim }) => {
    const employee = newEmployee();
    await pim.add(employee);
    await pim.deleteCreated();
    await pim.find(employee.id);
    await expect(pim.empty).toBeVisible();
    await expect(pim.rows).toHaveCount(0);
  });
});
