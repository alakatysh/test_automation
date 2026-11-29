import { test, expect } from '../fixtures';
import { USERS } from '../data/users';

test.use({ storageState: { cookies: [], origins: [] } });
// Historical lab 6 diagnostic: intentionally incorrect expectation.
test('diagnostic: intentional incorrect product count', async ({ page, loginPage, inventoryView }) => {
  await loginPage.open();
  await loginPage.loginAs(USERS.standard.username, USERS.standard.password);
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(inventoryView.products.cards).toHaveCount(7);
});
