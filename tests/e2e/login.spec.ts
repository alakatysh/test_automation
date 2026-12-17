import { test, expect } from '../fixtures';
import { USERS } from '../data/users';

test.describe('Вхід до системи', () => {
  test.use({ storageState: { cookies: [], origins: [] } });
  test.beforeEach(async ({ loginPage }) => { await loginPage.open(); });

  test('коректні дані відкривають каталог', { tag: '@smoke' }, async ({ page, loginPage, inventoryView }) => {
    await loginPage.loginAs(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryView.title).toHaveText('Products');
  });

  test('заблокований користувач не може увійти', async ({ page, loginPage }) => {
    await loginPage.loginAs(USERS.locked.username, USERS.locked.password);
    await expect(loginPage.error).toBeVisible();
    await expect(loginPage.error).toContainText(/locked out/i);
    await expect(page).toHaveURL(/\/$/);
    await expect(loginPage.submitButton).toBeVisible();
  });

  test('порожні поля не пропускають до системи', async ({ page, loginPage }) => {
    await loginPage.submit();
    await expect(loginPage.error).toBeVisible();
    await expect(loginPage.error).toContainText(/Username is required/i);
    await expect(page).toHaveURL(/\/$/);
  });
});
