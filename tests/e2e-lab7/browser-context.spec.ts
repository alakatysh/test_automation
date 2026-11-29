import { test, expect } from '@playwright/test';

test.describe('Вкладки та фрейми', () => {
  test('відкриття посилання в новій вкладці', async ({ page, context }) => {
    await page.goto('/windows');

    const pagePromise = context.waitForEvent('page');
    await page.getByRole('link', { name: 'Click Here', exact: true }).click();
    const newPage = await pagePromise;

    try {
      await expect(newPage).toHaveURL(/\/windows\/new\/?$/);
      await expect(newPage.getByRole('heading', { name: 'New Window', exact: true }))
        .toBeVisible();
      await expect(page.getByRole('heading', { name: 'Opening a new window', exact: true }))
        .toBeVisible();
      await expect(page).toHaveURL(/\/windows\/?$/);
    } finally {
      await newPage.close();
    }
  });

  test('введення тексту у вбудованому редакторі', async ({ page }) => {
    await page.goto('/iframe');
    const editor = page.frameLocator('#mce_0_ifr').locator('#tinymce');
    const text = 'Текст, уведений автотестом';

    await expect(editor).toBeEditable({ timeout: 15_000 });
    await editor.fill(text);

    await expect(editor).toHaveText(text);
  });
});
