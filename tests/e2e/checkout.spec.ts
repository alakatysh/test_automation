import { test, expect } from '@playwright/test';
import { addProduct, checkoutAndFinish, openCatalog, product } from './helpers';

test.describe('Варіант 11. Завершення замовлення', () => {
  test.beforeEach(async ({ page }) => {
    await openCatalog(page);
  });

  test('оформлення одного товару завершується повідомленням подяки', async ({ page }) => {
    const name = 'Sauce Labs Backpack';
    await addProduct(page, name);
    await checkoutAndFinish(page, [name]);
    await expect(page.getByTestId('complete-text')).toContainText(/dispatched/i);
  });

  test('після оформлення двох товарів кошик порожній і стан кнопок відновлений', async ({ page }) => {
    const names = ['Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt'] as const;
    for (const name of names) {
      await addProduct(page, name);
    }
    await checkoutAndFinish(page, names);

    await page.getByRole('button', { name: 'Back Home', exact: true }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
    for (const name of names) {
      await expect(product(page, name).getByRole('button', { name: 'Add to cart', exact: true })).toBeVisible();
    }
    await page.getByTestId('shopping-cart-link').click();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(page.getByTestId('inventory-item')).toHaveCount(0);
  });
});
