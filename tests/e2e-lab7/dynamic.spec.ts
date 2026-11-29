import { test, expect } from '@playwright/test';

test('динамічний вміст з’являється без явних пауз', async ({ page }) => {
  await page.goto('/dynamic_loading/2');
  await page.getByRole('button', { name: 'Start', exact: true }).click();

  const result = page.locator('#finish');
  await expect(result).toBeVisible({ timeout: 15_000 });
  await expect(result).toHaveText('Hello World!');
  await expect(page.locator('#loading')).toBeHidden();
});
