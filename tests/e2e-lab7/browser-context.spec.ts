import { test, expect } from '../fixtures/internet';

test.describe('Вкладки та фрейми', () => {
  test('відкриття посилання в новій вкладці', async ({ page, windowsPage }) => {
    await windowsPage.open();
    const newWindow = await windowsPage.openNewWindow();
    try {
      await expect(newWindow.page).toHaveURL(/\/windows\/new\/?$/);
      await expect(newWindow.heading).toBeVisible();
      await expect(windowsPage.heading).toBeVisible();
      await expect(page).toHaveURL(/\/windows\/?$/);
    } finally {
      await newWindow.close();
    }
  });
  test('введення тексту у вбудованому редакторі', async ({ editorPage }) => {
    await editorPage.open();
    const text = 'Текст, уведений автотестом';
    await expect(editorPage.editor).toBeEditable({ timeout: 15_000 });
    await editorPage.write(text);
    await expect(editorPage.editor).toHaveText(text);
  });
});
