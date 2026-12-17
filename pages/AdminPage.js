import { field, selectOption, search } from './form.js';

export class AdminPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'System Users' });
    this.username = field(page, 'Username').getByRole('textbox');
    this.rows = page.getByRole('row').filter({ has: page.getByRole('cell') });
    this.reset = page.getByRole('button', { name: 'Reset' });
  }

  async findUser(username) {
    await this.username.fill(username);
    await search(this.page);
  }

  async filterBy(label, value) {
    await selectOption(this.page, label, value);
    await search(this.page);
  }
}
