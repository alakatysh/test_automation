import { test, expect } from '../fixtures/internet';
import { type Page } from '@playwright/test';
import { type StatusCodesPage } from '../pages/internet/status-codes.page';

async function verifyStatusPage(page: Page, statusCodes: StatusCodesPage, code: number): Promise<void> {
  await statusCodes.open();
  await expect(statusCodes.link(code)).toBeVisible();
  await statusCodes.openCode(code);
  await expect(page).toHaveURL(new RegExp(`/status_codes/${code}/?$`));
  await expect(statusCodes.heading).toBeVisible();
  await expect(statusCodes.message(code)).toBeVisible();
}

test.describe('Варіант 11. Коди стану HTTP', () => {
  test('переходи за кодами 200 та 301', async ({ page, statusCodesPage }) => {
    for (const code of [200, 301]) {
      await test.step(`Код ${code}: адреса та текст сторінки`, async () => {
        await verifyStatusPage(page, statusCodesPage, code);
      });
    }
  });
  test('переходи за кодами 404 та 500', async ({ page, statusCodesPage }) => {
    for (const code of [404, 500]) {
      await test.step(`Код ${code}: адреса та текст сторінки`, async () => {
        await verifyStatusPage(page, statusCodesPage, code);
      });
    }
  });
});
