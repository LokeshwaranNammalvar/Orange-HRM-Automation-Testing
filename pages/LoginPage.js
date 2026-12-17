function credential(name) {
  const value = process.env[name];
  if (!value?.trim()) {
    throw new Error(name + ' is missing or blank. Set it in the project .env file or your shell.');
  }
  return value;
}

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

  async login(
    username = credential('ORANGEHRM_USERNAME'),
    password = credential('ORANGEHRM_PASSWORD'),
  ) {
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
