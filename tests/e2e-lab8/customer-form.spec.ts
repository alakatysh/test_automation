import { test, expect } from '../fixtures';
import { makeCustomer, type Customer } from '../data/factories';
import { type CustomerForm } from '../components/customer-form.component';

type ErrorKey = 'firstNameError' | 'lastNameError' | 'postalCodeError';
const cases: { field: keyof Customer; error: ErrorKey; message: string }[] = [
  { field: 'firstName', error: 'firstNameError', message: 'First Name is required' },
  { field: 'lastName', error: 'lastNameError', message: 'Last Name is required' },
  { field: 'postalCode', error: 'postalCodeError', message: 'Postal Code is required' },
];

test.describe('Варіант 11. Компонент форми покупця', () => {
  for (const item of cases) {
    test(`порожнє поле ${item.field} блокує оформлення`, async ({ page, inventoryPage, cartPage, checkoutPage }) => {
      await expect(inventoryPage.header.cartBadge).toHaveCount(0);
      await inventoryPage.product('Sauce Labs Onesie').addToCart();
      await expect(inventoryPage.header.cartBadge).toHaveText('1');
      await inventoryPage.header.openCart();
      await cartPage.checkout();
      await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
      const form: CustomerForm = checkoutPage.form;
      await form.fillCustomer(makeCustomer({ [item.field]: '' }));
      await form.submit();
      await expect(form[item.error]).toBeVisible();
      await expect(form[item.error]).toContainText(item.message);
      await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
      await expect(inventoryPage.header.cartBadge).toHaveText('1');
    });
  }
});
