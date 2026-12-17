import { type Page, type Locator } from '@playwright/test';
import { CustomerForm } from '../components/customer-form.component';
import { ProductList } from '../components/product-card.component';

export class CheckoutPage {
  readonly form: CustomerForm;
  readonly products: ProductList;
  readonly completeHeader: Locator;
  readonly completeText: Locator;
  private readonly finishButton: Locator;
  private readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.form = new CustomerForm(page.locator('form'));
    this.products = new ProductList(page.locator('body'));
    this.completeHeader = page.getByTestId('complete-header');
    this.completeText = page.getByTestId('complete-text');
    this.finishButton = page.getByRole('button', { name: 'Finish', exact: true });
    this.backHomeButton = page.getByRole('button', { name: 'Back Home', exact: true });
  }

  async finish(): Promise<void> { await this.finishButton.click(); }
  async backHome(): Promise<void> { await this.backHomeButton.click(); }
}
