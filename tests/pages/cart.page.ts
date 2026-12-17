import { type Page, type Locator } from '@playwright/test';
import { ProductList } from '../components/product-card.component';

export class CartPage {
  readonly products: ProductList;
  private readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.products = new ProductList(page.locator('body'));
    this.checkoutButton = page.getByRole('button', { name: 'Checkout', exact: true });
  }

  async checkout(): Promise<void> { await this.checkoutButton.click(); }
}
