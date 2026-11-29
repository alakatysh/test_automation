import { test, expect, type Page } from '@playwright/test';

async function verifyStatusPage(page: Page, code: number): Promise<void> {
  await page.goto('/status_codes');
  const link = page.getByRole('link', { name: String(code), exact: true });
  await expect(link).toBeVisible();
  await link.click();

  await expect(page).toHaveURL(new RegExp(`/status_codes/${code}/?$`));
  await expect(page.getByRole('heading', { name: 'Status Codes', exact: true }))
    .toBeVisible();
  await expect(page.getByText(`This page returned a ${code} status code.`, { exact: false }))
    .toBeVisible();
}

test.describe('Варіант 11. Коди стану HTTP', () => {
  test('переходи за кодами 200 та 301', async ({ page }) => {
    for (const code of [200, 301]) {
      await test.step(`Код ${code}: адреса та текст сторінки`, async () => {
        await verifyStatusPage(page, code);
      });
    }
  });

  test('переходи за кодами 404 та 500', async ({ page }) => {
    for (const code of [404, 500]) {
      await test.step(`Код ${code}: адреса та текст сторінки`, async () => {
        await verifyStatusPage(page, code);
      });
    }
  });
});
