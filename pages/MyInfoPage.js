export class MyInfoPage {
  constructor(page) {
    this.page = page;
    this.personal = page.getByRole('heading', { name: 'Personal Details' });
    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
  }

  async openTab(name) {
    await this.page.getByRole('tab', { name, exact: true }).getByRole('link').click();
  }
}
