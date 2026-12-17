import { test as base, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { seedFor } from '../data/factories';

type Fixtures = {
  loginPage: LoginPage;
  inventoryView: InventoryPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  seedFaker: void;
};

export const test = base.extend<Fixtures>({
  // eslint-disable-next-line no-empty-pattern -- Playwright fixture syntax requires destructuring.
  seedFaker: [async ({}, use, testInfo) => {
    faker.seed(seedFor(testInfo.titlePath.join(' > ')));
    await use();
  }, { auto: true }],
  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
  inventoryView: async ({ page }, use) => { await use(new InventoryPage(page)); },
  inventoryPage: async ({ inventoryView }, use) => {
    await inventoryView.open();
    await use(inventoryView);
  },
  cartPage: async ({ page }, use) => { await use(new CartPage(page)); },
  checkoutPage: async ({ page }, use) => { await use(new CheckoutPage(page)); },
});

export { expect };
