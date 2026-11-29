import { test, expect } from '@playwright/test';

test.describe('Таблиці даних', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/tables');
    await expect(page.locator('#table1 tbody tr')).toHaveCount(4);
  });

  test('таблиця містить чотири рядки', async ({ page }) => {
    await expect(page.locator('#table1')).toBeVisible();
    await expect(page.locator('#table1 tbody tr')).toHaveCount(4);
  });

  test('пошук рядка за прізвищем', async ({ page }) => {
    const row = page.locator('#table1 tbody tr').filter({
      has: page.getByRole('cell', { name: 'Conway', exact: true }),
    });

    await expect(row).toHaveCount(1);
    await expect(row.getByRole('cell', { name: 'tconway@earthlink.net', exact: true }))
      .toBeVisible();
    await expect(row.getByRole('cell', { name: '$50.00', exact: true })).toBeVisible();
  });

  test('сортування за прізвищем упорядковує стовпець', async ({ page }) => {
    const table = page.locator('#table1');
    const names = table.locator('tbody tr td:first-child');
    await expect(names).toHaveCount(4);
    const expected = (await names.allTextContents()).map((name) => name.trim()).sort();

    await table.getByRole('columnheader', { name: 'Last Name', exact: true }).click();

    await expect(names).toHaveText(expected);
  });

  test('сума значень стовпця Due дорівнює 251 долару', async ({ page }) => {
    const amounts = page.locator('#table1 tbody tr td:nth-child(4)');
    await expect(amounts).toHaveCount(4);
    const texts = await amounts.allTextContents();
    const total = texts
      .map((text) => Number(text.replace('$', '').trim()))
      .reduce((sum, value) => sum + value, 0);

    // Фактичні значення стенду: 50 + 51 + 100 + 50 = 251.
    expect(total).toBeCloseTo(251, 2);
  });
});
