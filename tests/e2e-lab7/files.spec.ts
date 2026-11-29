import { test, expect } from '../fixtures/internet';
import path from 'node:path';
import fs from 'node:fs/promises';

test.describe('Файлові операції', () => {
  test('вивантаження текстового файлу на сервер', async ({ uploadPage }) => {
    await uploadPage.open();
    const filePath = path.resolve(__dirname, 'files', 'upload-sample.txt');
    await uploadPage.upload(filePath);
    await expect(uploadPage.heading).toBeVisible();
    await expect(uploadPage.uploadedFile).toHaveText('upload-sample.txt');
  });
  test('завантаження відомого файлу зі сторінки', async ({ downloadPage }, testInfo) => {
    await downloadPage.open();
    const filename = '1Mb.dat';
    await expect(downloadPage.fileLink(filename)).toBeVisible();
    const download = await downloadPage.download(filename);
    expect(download.suggestedFilename()).toBe(filename);
    const target = testInfo.outputPath(filename);
    await download.saveAs(target);
    expect(await download.failure()).toBeNull();
    const stat = await fs.stat(target);
    expect(stat.isFile()).toBe(true);
    expect(stat.size).toBeGreaterThan(0);
  });
});
