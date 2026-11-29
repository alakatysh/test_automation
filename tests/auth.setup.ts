import { test as setup, expect } from './fixtures';
import { mkdir } from 'node:fs/promises';
import { USERS } from './data/users';

setup('збереження стану стандартного користувача', async ({ page, loginPage, inventoryView }) => {
  await loginPage.open();
  await loginPage.loginAs(USERS.standard.username, USERS.standard.password);
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(inventoryView.title).toHaveText('Products');
  await expect(inventoryView.header.cartBadge).toHaveCount(0);
  await mkdir('.auth', { recursive: true });
  await page.context().storageState({ path: '.auth/standard.json' });
});
