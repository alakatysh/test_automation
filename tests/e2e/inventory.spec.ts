import { test, expect } from '../fixtures';

test.describe('Каталог товарів', () => {
  test('каталог містить шість товарів', async ({ inventoryPage }, testInfo) => {
    await testInfo.attach('CI shard', { body: process.env.LAB9_SHARD || 'local', contentType: 'text/plain' });
    await test.step('Перевірити кількість товарів', async () => {
      await expect(inventoryPage.products.cards).toHaveCount(7);
    });
  });

  test('сортування за зростанням ціни впорядковує список', async ({ inventoryPage }) => {
    const prices = inventoryPage.products.prices;
    await expect(prices).toHaveCount(6);
    const initial = await prices.allTextContents();
    const sorted = [...initial].sort((a, b) => Number(a.replace('$', '')) - Number(b.replace('$', '')));
    await inventoryPage.sortBy('lohi');
    await expect(inventoryPage.sort).toHaveValue('lohi');
    await expect(prices).toHaveText(sorted);
  });

  test('додавання товару оновлює лічильник кошика', { tag: '@smoke' }, async ({ inventoryPage }) => {
    const product = inventoryPage.product('Sauce Labs Backpack');
    await expect(inventoryPage.header.cartBadge).toHaveCount(0);
    await expect(product.name).toHaveText('Sauce Labs Backpack');
    await product.addToCart();
    await expect(product.removeButton).toBeVisible();
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  });

  test('видалення товару очищає лічильник', async ({ inventoryPage }) => {
    const product = inventoryPage.product('Sauce Labs Bike Light');
    await expect(inventoryPage.header.cartBadge).toHaveCount(0);
    await product.addToCart();
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
    await product.remove();
    await expect(inventoryPage.header.cartBadge).toHaveCount(0);
    await expect(product.addButton).toBeVisible();
  });
});
