import { test, expect } from '@playwright/test';
import { USERS } from '../e2e/data';
import { login } from '../e2e/helpers';

// Fixed waits are used ONLY for the required controlled experiment.
// All three modes use the same login procedure, browser and worker count.
test.use({ trace: 'off', screenshot: 'off' });

for (const ms of [1000, 5000]) {
  test(`fixed-${ms}`, async ({ page }) => {
    await login(page, USERS.slow);
    await page.waitForTimeout(ms);
    // A snapshot of the text, without an auto-retrying assertion.
    const titles = await page.getByTestId('title').allTextContents();
    expect(titles).toEqual(['Products']);
  });
}

test('auto-wait', async ({ page }) => {
  await login(page, USERS.slow);
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(page.getByTestId('title')).toHaveText('Products');
});
