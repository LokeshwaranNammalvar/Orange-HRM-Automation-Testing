import { field, selectOption, search } from './form.js';

export class RecruitmentPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Candidates' });
    this.rows = page.getByRole('row').filter({ has: page.getByRole('cell') });
    this.keywords = field(page, 'Keywords').getByRole('textbox');
    this.name = field(page, 'Candidate Name').getByRole('textbox');
    this.vacancies = page.getByRole('link', { name: 'Vacancies' });
    this.reset = page.getByRole('button', { name: 'Reset' });
  }

  async findCandidate(name) {
    await this.name.fill(name.split(' ')[0]);
    await this.page.getByRole('option').filter({ hasText: name }).first().click();
    await search(this.page);
  }

  async filterStatus(status) {
    await selectOption(this.page, 'Status', status);
    await search(this.page);
  }
}
