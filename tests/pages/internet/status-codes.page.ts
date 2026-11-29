import { type Page, type Locator } from '@playwright/test';

export class StatusCodesPage {
  readonly heading: Locator;
  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Status Codes', exact: true });
  }
  async open(): Promise<void> { await this.page.goto('/status_codes'); }
  link(code: number): Locator { return this.page.getByRole('link', { name: String(code), exact: true }); }
  message(code: number): Locator {
    return this.page.getByText(`This page returned a ${code} status code.`, { exact: false });
  }
  async openCode(code: number): Promise<void> { await this.link(code).click(); }
}
