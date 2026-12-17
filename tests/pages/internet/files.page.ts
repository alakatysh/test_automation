import { type Page, type Locator, type Download } from '@playwright/test';

export class UploadPage {
  private readonly fileInput: Locator;
  private readonly submit: Locator;
  readonly heading: Locator;
  readonly uploadedFile: Locator;
  constructor(private readonly page: Page) {
    this.fileInput = page.locator('#file-upload');
    this.submit = page.locator('#file-submit');
    this.heading = page.getByRole('heading', { name: 'File Uploaded!', exact: true });
    this.uploadedFile = page.locator('#uploaded-files');
  }
  async open(): Promise<void> { await this.page.goto('/upload'); }
  async upload(filePath: string): Promise<void> {
    await this.fileInput.setInputFiles(filePath);
    await this.submit.click();
  }
}

export class DownloadPage {
  constructor(private readonly page: Page) {}
  async open(): Promise<void> { await this.page.goto('/download'); }
  fileLink(filename: string): Locator {
    return this.page.getByRole('link', { name: filename, exact: true });
  }
  async download(filename: string): Promise<Download> {
    const pending = this.page.waitForEvent('download');
    await this.fileLink(filename).click();
    return await pending;
  }
}
