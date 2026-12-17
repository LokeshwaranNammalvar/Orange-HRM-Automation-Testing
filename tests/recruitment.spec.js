import { test, expect } from '../fixtures/baseFixture.js';
import { submitEmptyForm } from '../pages/form.js';
import data from '../test-data/recruitmentData.json' with { type: 'json' };

test.describe('Recruitment', () => {
  test.beforeEach(async ({ loginPage, dashboard, recruitment }) => {
    await loginPage.signIn();
    await dashboard.openModule('Recruitment');
    await recruitment.heading.waitFor();
  });

  test('TC_REC_001 - Open candidate search', async ({ page, recruitment }) => {
    await expect(page).toHaveURL(/recruitment\/viewCandidates/);
    await expect(recruitment.name).toBeVisible();
  });

  test('TC_REC_002 - List candidates', async ({ page, recruitment }) => {
    await expect(page.getByRole('columnheader', { name: /Candidate/ })).toBeVisible();
    await expect(recruitment.rows.first()).toBeVisible();
  });

  test('TC_REC_003 - Search for a listed candidate', async ({ recruitment }) => {
    const name = (await recruitment.rows.first().getByRole('cell').nth(2).innerText()).trim();
    await recruitment.findCandidate(name);
    await expect(recruitment.rows.first()).toBeVisible();
    for (const row of await recruitment.rows.all()) {
      await expect(row.getByRole('cell').nth(2)).toHaveText(name);
    }
  });

  test('TC_REC_004 - Filter candidates by status', async ({ recruitment }) => {
    await recruitment.rows.first().waitFor();
    await recruitment.filterStatus(data.status);
    await expect(recruitment.rows.first()).toBeVisible();
    for (const row of await recruitment.rows.all()) {
      await expect(row.getByRole('cell').nth(5)).toHaveText(data.status);
    }
  });

  test('TC_REC_005 - Reset keywords', async ({ recruitment }) => {
    await recruitment.keywords.fill(data.keyword);
    await recruitment.reset.click();
    await expect(recruitment.keywords).toHaveValue('');
  });

  test('TC_REC_006 - Open vacancy list', async ({ recruitment, page }) => {
    await recruitment.vacancies.click();
    await expect(page.getByRole('heading', { name: 'Vacancies' })).toBeVisible();
    await expect(page.getByRole('table')).toBeVisible();
  });

  test('TC_REC_007 - Require candidate name and email', async ({ page }) => {
    await submitEmptyForm(page);
    await expect(page.getByText('Required', { exact: true })).toHaveCount(3);
  });
});
