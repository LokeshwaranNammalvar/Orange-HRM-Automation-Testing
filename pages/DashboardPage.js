export class DashboardPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Dashboard' });
    this.profile = page.getByRole('banner').getByAltText('profile picture');
    this.logout = page.getByText('Logout', { exact: true });
    this.leaveShortcut = page.getByRole('button', { name: 'Leave List' });
  }

  async openModule(name) {
    await this.page.getByRole('link', { name, exact: true }).click();
  }

  async signOut() {
    await this.profile.click();
    await this.logout.click();
  }
}
