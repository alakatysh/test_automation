import { test, expect } from '../fixtures/internet';
import path from 'node:path';
import fs from 'node:fs/promises';
import { randomUUID } from 'node:crypto';

test.describe('Файлові операції', () => {
  test('вивантаження текстового файлу на сервер', async ({ uploadPage }) => {
    await uploadPage.open();
    const filePath = path.resolve(__dirname, 'files', 'upload-sample.txt');

    await uploadPage.upload(filePath);
    await expect(uploadPage.heading).toBeVisible();
    await expect(uploadPage.uploadedFile).toHaveText('upload-sample.txt');
  });

  test('завантаження відомого файлу зі сторінки', async ({
    uploadPage,
    downloadPage,
  }, testInfo) => {
    const filename = `lab9-${randomUUID()}.txt`;
    const content = 'Lab 9 download test';

    const source = testInfo.outputPath('upload', filename);
    await fs.mkdir(path.dirname(source), { recursive: true });
    await fs.writeFile(source, content);

    await uploadPage.open();
    await uploadPage.upload(source);
    await expect(uploadPage.uploadedFile).toHaveText(filename);

    await downloadPage.open();
    await expect(downloadPage.fileLink(filename)).toBeVisible();

    const download = await downloadPage.download(filename);
    expect(download.suggestedFilename()).toBe(filename);

    const target = testInfo.outputPath('download', filename);
    await download.saveAs(target);

    expect(await download.failure()).toBeNull();
    expect(await fs.readFile(target, 'utf8')).toBe(content);
  });
});