export class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.submit = page.getByRole('button', { name: 'Login' });
    this.forgot = page.getByText('Forgot your password?');
    this.error = page.getByText('Invalid credentials', { exact: true });
  }

  async navigate() {
    await this.page.goto('/web/index.php/auth/login');
  }

  async login(username = process.env.ORANGEHRM_USERNAME, password = process.env.ORANGEHRM_PASSWORD) {
    if (username === undefined || password === undefined) {
      throw new Error('Set ORANGEHRM_USERNAME and ORANGEHRM_PASSWORD in .env before running login tests.');
    }
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submit.click();
  }

  async signIn() {
    await this.navigate();
    await this.login();
    await this.page.waitForURL('**/dashboard/index');
  }
}
