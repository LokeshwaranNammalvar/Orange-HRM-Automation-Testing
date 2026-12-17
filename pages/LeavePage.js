import { field, selectOption, search } from './form.js';

export class LeavePage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Leave List' });
    this.from = field(page, 'From Date').getByRole('textbox');
    this.to = field(page, 'To Date').getByRole('textbox');
    this.statuses = page.locator('.oxd-multiselect-chips-area');
    this.result = page.locator('span').filter({ hasText: /Records? Found/ });
    this.rows = page.getByRole('row').filter({ has: page.getByRole('cell') });
    this.reset = page.getByRole('button', { name: 'Reset' });
  }

  async addStatus(status) {
    await selectOption(this.page, 'Show Leave with Status', status);
  }

  async search() {
    const refreshed = this.page.waitForResponse('**/leave/employees/leave-requests**');
    await search(this.page);
    await refreshed;
    await this.result.waitFor();
  }

  async selectSingleDay() {
    const start = await this.from.inputValue();
    await this.to.fill(start);
    await this.to.press('Tab');
    return start;
  }
}
