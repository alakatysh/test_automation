import { test, expect } from '../fixtures';
import { USERS } from '../data/users';

// Historical lab 6 experiment; excluded from all regular suites.
test.use({ trace: 'off', screenshot: 'off', storageState: { cookies: [], origins: [] } });

for (const ms of [1000, 5000]) {
  test(`fixed-${ms}`, async ({ page, loginPage, inventoryView }) => {
    await loginPage.open();
    await loginPage.loginAs(USERS.slow.username, USERS.slow.password);
    await page.waitForTimeout(ms);
    expect(await inventoryView.title.allTextContents()).toEqual(['Products']);
  });
}

test('auto-wait', async ({ page, loginPage, inventoryView }) => {
  await loginPage.open();
  await loginPage.loginAs(USERS.slow.username, USERS.slow.password);
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(inventoryView.title).toHaveText('Products');
});
