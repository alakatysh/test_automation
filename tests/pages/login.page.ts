import { type Page, type Locator } from '@playwright/test';

export class LoginPage {
  private readonly username: Locator;
  private readonly password: Locator;
  readonly submitButton: Locator;
  readonly error: Locator;

  constructor(private readonly page: Page) {
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.submitButton = page.getByRole('button', { name: 'Login', exact: true });
    this.error = page.getByTestId('error');
  }

  async open(): Promise<void> { await this.page.goto('/'); }

  async loginAs(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submit();
  }

  async submit(): Promise<void> { await this.submitButton.click(); }
}
