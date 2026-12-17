import { type Page, type Locator } from '@playwright/test';

export class NewWindowPage {
  readonly heading: Locator;
  constructor(readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'New Window', exact: true });
  }
  async close(): Promise<void> { await this.page.close(); }
}

export class WindowsPage {
  readonly heading: Locator;
  private readonly link: Locator;
  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Opening a new window', exact: true });
    this.link = page.getByRole('link', { name: 'Click Here', exact: true });
  }
  async open(): Promise<void> { await this.page.goto('/windows'); }
  async openNewWindow(): Promise<NewWindowPage> {
    const pending = this.page.context().waitForEvent('page');
    await this.link.click();
    return new NewWindowPage(await pending);
  }
}

export class EditorPage {
  readonly editor: Locator;
  constructor(private readonly page: Page) {
    this.editor = page.frameLocator('#mce_0_ifr').locator('#tinymce');
  }
  async open(): Promise<void> { await this.page.goto('/iframe'); }
  async write(text: string): Promise<void> { await this.editor.fill(text); }
}
