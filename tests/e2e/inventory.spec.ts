import { test, expect } from '@playwright/test';
import { addProduct, openCatalog, product } from './helpers';

test.describe('Каталог товарів', () => {
  test.beforeEach(async ({ page }) => {
    await openCatalog(page);
  });

  test('каталог містить шість товарів', async ({ page }) => {
    await expect(page.getByTestId('inventory-item')).toHaveCount(6);
  });

  test('сортування за зростанням ціни впорядковує список', async ({ page }) => {
    const prices = page.getByTestId('inventory-item-price');
    await expect(prices).toHaveCount(6);
    const initial = await prices.allTextContents();
    const sorted = [...initial].sort((a, b) => Number(a.replace('$', '')) - Number(b.replace('$', '')));

    const sort = page.getByTestId('product-sort-container');
    await sort.selectOption('lohi');
    await expect(sort).toHaveValue('lohi');
    await expect(prices).toHaveText(sorted);
  });

  test('додавання товару оновлює лічильник кошика', async ({ page }) => {
    const badge = page.getByTestId('shopping-cart-badge');
    await expect(badge).toHaveCount(0);
    await addProduct(page, 'Sauce Labs Backpack');
    await expect(badge).toHaveText('1');
  });

  test('видалення товару очищає лічильник', async ({ page }) => {
    const name = 'Sauce Labs Bike Light';
    const item = product(page, name);
    const badge = page.getByTestId('shopping-cart-badge');
    await addProduct(page, name);
    await expect(badge).toHaveText('1');
    await item.getByRole('button', { name: 'Remove', exact: true }).click();
    await expect(badge).toHaveCount(0);
    await expect(item.getByRole('button', { name: 'Add to cart', exact: true })).toBeVisible();
  });
});
