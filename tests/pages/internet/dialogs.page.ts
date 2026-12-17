import { type Page, type Locator } from '@playwright/test';

export class DialogsPage {
  readonly result: Locator;
  private readonly alertButton: Locator;
  private readonly confirmButton: Locator;
  private readonly promptButton: Locator;
  constructor(private readonly page: Page) {
    this.result = page.locator('#result');
    this.alertButton = page.getByRole('button', { name: 'Click for JS Alert', exact: true });
    this.confirmButton = page.getByRole('button', { name: 'Click for JS Confirm', exact: true });
    this.promptButton = page.getByRole('button', { name: 'Click for JS Prompt', exact: true });
  }
  async open(): Promise<void> { await this.page.goto('/javascript_alerts'); }
  async acceptAlert(): Promise<{ type: string; message: string } | undefined> {
    let observed: { type: string; message: string } | undefined;
    this.page.once('dialog', async dialog => {
      observed = { type: dialog.type(), message: dialog.message() };
      await dialog.accept();
    });
    await this.alertButton.click();
    return observed;
  }
  async cancelConfirm(): Promise<void> {
    this.page.once('dialog', dialog => dialog.dismiss());
    await this.confirmButton.click();
  }
  async answerPrompt(value: string): Promise<void> {
    this.page.once('dialog', dialog => dialog.accept(value));
    await this.promptButton.click();
  }
}
