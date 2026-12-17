export function field(page, label) {
  return page.locator('.oxd-input-group').filter({
    has: page.locator('label').filter({ hasText: label }),
  });
}

export async function selectOption(page, label, value) {
  await field(page, label).locator('.oxd-select-text').click();
  await page.getByRole('option', { name: value, exact: true }).click();
}

export async function search(page) {
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await page.locator('.oxd-loading-spinner').first().waitFor({ state: 'hidden' });
}

export async function submitEmptyForm(page) {
  await page.getByRole('button', { name: /Add$/ }).click();
  await page.getByRole('button', { name: 'Save', exact: true }).click();
}
