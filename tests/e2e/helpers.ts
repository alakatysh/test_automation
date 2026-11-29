import { expect, type Page } from '@playwright/test';
import { BUYER, USERS } from './data';

export async function login(page: Page, user: { username: string; password: string } = USERS.standard): Promise<void> {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(user.username);
  await page.getByPlaceholder('Password').fill(user.password);
  await page.getByRole('button', { name: 'Login', exact: true }).click();
}

export async function openCatalog(page: Page): Promise<void> {
  await login(page);
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(page.getByTestId('title')).toHaveText('Products');
}

export function product(page: Page, name: string) {
  return page.getByTestId('inventory-item').filter({
    has: page.getByTestId('inventory-item-name').and(page.getByText(name, { exact: true })),
  });
}

export async function addProduct(page: Page, name: string): Promise<void> {
  const item = product(page, name);
  await expect(item).toHaveCount(1);
  await item.getByRole('button', { name: 'Add to cart', exact: true }).click();
  await expect(item.getByRole('button', { name: 'Remove', exact: true })).toBeVisible();
}

export async function checkoutAndFinish(page: Page, names: readonly string[]): Promise<void> {
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText(String(names.length));
  await page.getByTestId('shopping-cart-link').click();
  await expect(page).toHaveURL(/\/cart\.html$/);
  await expect(page.getByTestId('inventory-item')).toHaveCount(names.length);
  for (const name of names) {
    await expect(product(page, name)).toHaveCount(1);
  }

  await page.getByRole('button', { name: 'Checkout', exact: true }).click();
  await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
  await page.getByTestId('firstName').fill(BUYER.firstName);
  await page.getByTestId('lastName').fill(BUYER.lastName);
  await page.getByTestId('postalCode').fill(BUYER.postalCode);
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
  await expect(page.getByTestId('inventory-item')).toHaveCount(names.length);
  for (const name of names) {
    await expect(product(page, name)).toHaveCount(1);
  }

  await page.getByRole('button', { name: 'Finish', exact: true }).click();
  await expect(page).toHaveURL(/\/checkout-complete\.html$/);
  await expect(page.getByTestId('complete-header')).toHaveText(/Thank you for your order!/i);
  await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
}
