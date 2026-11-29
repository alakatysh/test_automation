import { test, expect } from '@playwright/test';

test.describe('Діалоги JavaScript', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/javascript_alerts');
  });

  test('просте повідомлення alert', async ({ page }) => {
    let observed: { type: string; message: string } | undefined;
    page.once('dialog', async (dialog) => {
      observed = { type: dialog.type(), message: dialog.message() };
      await dialog.accept();
    });

    await page.getByRole('button', { name: 'Click for JS Alert', exact: true }).click();

    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
    expect(observed).toEqual({ type: 'alert', message: 'I am a JS Alert' });
  });

  test('скасування підтвердження confirm', async ({ page }) => {
    page.once('dialog', (dialog) => dialog.dismiss());

    await page.getByRole('button', { name: 'Click for JS Confirm', exact: true }).click();

    await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
  });

  test('введення значення у prompt', async ({ page }) => {
    const value = 'Тестове значення';
    page.once('dialog', (dialog) => dialog.accept(value));

    await page.getByRole('button', { name: 'Click for JS Prompt', exact: true }).click();

    await expect(page.locator('#result')).toHaveText(`You entered: ${value}`);
  });
});
