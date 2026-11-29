import { test, expect } from '@playwright/test';
import { USERS } from './data';

test.describe('Вхід до системи', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('коректні дані відкривають каталог', async ({ page }) => {
    await page.getByPlaceholder('Username').fill(USERS.standard.username);
    await page.getByPlaceholder('Password').fill(USERS.standard.password);
    await page.getByRole('button', { name: 'Login', exact: true }).click();

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByTestId('title')).toHaveText('Products');
  });

  test('заблокований користувач не може увійти', async ({ page }) => {
    await page.getByPlaceholder('Username').fill(USERS.locked.username);
    await page.getByPlaceholder('Password').fill(USERS.locked.password);
    await page.getByRole('button', { name: 'Login', exact: true }).click();

    const error = page.getByTestId('error');
    await expect(error).toBeVisible();
    await expect(error).toContainText(/locked out/i);
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeVisible();
  });

  test('порожні поля не пропускають до системи', async ({ page }) => {
    await page.getByRole('button', { name: 'Login', exact: true }).click();

    const error = page.getByTestId('error');
    await expect(error).toBeVisible();
    await expect(error).toContainText(/Username is required/i);
    await expect(page).toHaveURL(/\/$/);
  });
});
