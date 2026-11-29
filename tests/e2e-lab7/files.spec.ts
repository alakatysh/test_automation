import { test, expect } from '@playwright/test';
import path from 'node:path';
import fs from 'node:fs/promises';

test.describe('Файлові операції', () => {
  test('вивантаження текстового файлу на сервер', async ({ page }) => {
    await page.goto('/upload');
    const filePath = path.resolve(__dirname, 'files', 'upload-sample.txt');

    await page.locator('#file-upload').setInputFiles(filePath);
    await page.locator('#file-submit').click();

    await expect(page.getByRole('heading', { name: 'File Uploaded!', exact: true }))
      .toBeVisible();
    await expect(page.locator('#uploaded-files')).toHaveText('upload-sample.txt');
  });

  test('завантаження відомого файлу зі сторінки', async ({ page }, testInfo) => {
    await page.goto('/download');
    // Не вибираємо випадковий файл, доданий іншими відвідувачами.
    const filename = '1Mb.dat';
    const link = page.getByRole('link', { name: filename, exact: true });
    await expect(link).toBeVisible();

    const downloadPromise = page.waitForEvent('download');
    await link.click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toBe(filename);
    const target = testInfo.outputPath(filename);
    await download.saveAs(target);
    expect(await download.failure()).toBeNull();
    const stat = await fs.stat(target);
    expect(stat.isFile()).toBe(true);
    expect(stat.size).toBeGreaterThan(0);
  });
});
