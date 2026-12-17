import { test, expect } from '../fixtures';
import { makeCustomer } from '../data/factories';
import { type Page } from '@playwright/test';
import { type InventoryPage } from '../pages/inventory.page';
import { type CartPage } from '../pages/cart.page';
import { type CheckoutPage } from '../pages/checkout.page';

// Test-level helper: assertions stay outside Page Objects.
async function completeOrder(page: Page, inventory: InventoryPage, cart: CartPage,
  checkout: CheckoutPage, names: readonly string[]): Promise<void> {
  await test.step('Додати товар до кошика', async () => {
    await expect(inventory.header.cartBadge).toHaveCount(0);
    for (const name of names) {
      const item = inventory.product(name);
      await expect(item.name).toHaveText(name);
      await item.addToCart();
      await expect(item.removeButton).toBeVisible();
    }
    await expect(inventory.header.cartBadge).toHaveText(String(names.length));
  });
  await test.step('Перейти до кошика та почати оформлення', async () => {
    await inventory.header.openCart();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cart.products.cards).toHaveCount(names.length);
    for (const name of names) await expect(cart.products.product(name).name).toHaveText(name);
    await cart.checkout();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
  });
  await test.step('Заповнити дані покупця', async () => {
    await checkout.form.fillCustomer(makeCustomer());
    await checkout.form.submit();
    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(checkout.products.cards).toHaveCount(names.length);
    for (const name of names) await expect(checkout.products.product(name).name).toHaveText(name);
  });
  await test.step('Підтвердити замовлення і перевірити результат', async () => {
    await checkout.finish();
    await expect(page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(checkout.completeHeader).toHaveText(/Thank you for your order!/i);
    await expect(inventory.header.cartBadge).toHaveCount(0);
  });
}

test.describe('Варіант 11. Завершення замовлення', () => {
  test('оформлення одного товару завершується повідомленням подяки', { tag: '@smoke' }, async ({ page, inventoryPage, cartPage, checkoutPage }) => {
    await completeOrder(page, inventoryPage, cartPage, checkoutPage, ['Sauce Labs Backpack']);
    await expect(checkoutPage.completeText).toContainText(/dispatched/i);
  });

  test('після оформлення двох товарів кошик порожній і стан кнопок відновлений', async ({ page, inventoryPage, cartPage, checkoutPage }) => {
    const names = ['Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt'];
    await completeOrder(page, inventoryPage, cartPage, checkoutPage, names);
    await checkoutPage.backHome();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.header.cartBadge).toHaveCount(0);
    for (const name of names) await expect(inventoryPage.product(name).addButton).toBeVisible();
    await inventoryPage.header.openCart();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.products.cards).toHaveCount(0);
  });
});
