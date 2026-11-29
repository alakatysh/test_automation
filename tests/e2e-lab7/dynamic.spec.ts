import { test, expect } from '../fixtures/internet';

test('динамічний вміст з’являється без явних пауз', async ({ dynamicPage }) => {
  await dynamicPage.open();
  await dynamicPage.start();
  await expect(dynamicPage.result).toBeVisible({ timeout: 15_000 });
  await expect(dynamicPage.result).toHaveText('Hello World!');
  await expect(dynamicPage.loading).toBeHidden();
});
