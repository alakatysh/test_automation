import { type Page, type Locator } from '@playwright/test';

export class DynamicPage {
  readonly result: Locator;
  readonly loading: Locator;
  private readonly startButton: Locator;
  constructor(private readonly page: Page) {
    this.result = page.locator('#finish');
    this.loading = page.locator('#loading');
    this.startButton = page.getByRole('button', { name: 'Start', exact: true });
  }
  async open(): Promise<void> { await this.page.goto('/dynamic_loading/2'); }
  async start(): Promise<void> { await this.startButton.click(); }
}
