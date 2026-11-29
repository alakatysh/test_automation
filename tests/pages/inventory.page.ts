import { type Page, type Locator } from '@playwright/test';
import { Header } from '../components/header.component';
import { ProductList, type ProductCard } from '../components/product-card.component';

export class InventoryPage {
  readonly header: Header;
  readonly products: ProductList;
  readonly title: Locator;
  readonly sort: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page.locator('.primary_header'));
    this.products = new ProductList(page.locator('body'));
    this.title = page.getByTestId('title');
    this.sort = page.getByTestId('product-sort-container');
  }

  async open(): Promise<void> { await this.page.goto('/inventory.html'); }
  product(name: string): ProductCard { return this.products.product(name); }
  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sort.selectOption(option);
  }
}
