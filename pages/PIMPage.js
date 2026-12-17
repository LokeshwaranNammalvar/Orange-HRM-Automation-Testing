import { field, search } from './form.js';

export class PIMPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Employee Information' });
    this.rows = page.getByRole('row').filter({ has: page.getByRole('cell') });
    this.id = field(page, 'Employee Id').getByRole('textbox');
    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
    this.details = page.getByRole('heading', { name: 'Personal Details' });
    this.reset = page.getByRole('button', { name: 'Reset' });
    this.empty = page.locator('span').filter({ hasText: 'No Records Found' });
    this.created = null;
  }

  async find(id) {
    await this.id.fill(id);
    await search(this.page);
  }

  async add(employee) {
    await this.page.getByRole('button', { name: /Add$/ }).click();
    await this.firstName.fill(employee.firstName);
    await this.lastName.fill(employee.lastName);
    await this.id.fill(employee.id);
    this.created = employee;
    await this.page.getByRole('button', { name: 'Save' }).click();
    await this.details.waitFor();
  }

  async updateFirstName(value) {
    await this.firstName.fill(value);
    await this.page.locator('form').filter({ has: this.firstName }).getByRole('button', { name: 'Save' }).click();
    await this.page.getByText('Successfully Updated').waitFor();
    await this.page.reload();
    await this.details.waitFor();
  }

  async deleteCreated() {
    const employee = this.created;
    await this.page.goto('/web/index.php/pim/viewEmployeeList');
    await this.rows.first().waitFor();
    await this.find(employee.id);
    const ownedRow = this.rows
      .filter({ has: this.page.getByRole('cell', { name: employee.id, exact: true }) })
      .filter({ has: this.page.getByRole('cell', { name: employee.lastName, exact: true }) });
    await ownedRow.locator('button').filter({ has: this.page.locator('.bi-trash') }).click();
    await this.page.getByRole('button', { name: /Yes, Delete/ }).click();
    await this.page.getByText('Successfully Deleted').waitFor();
    this.created = null;
  }
}
