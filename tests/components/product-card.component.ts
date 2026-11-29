import { type Locator } from '@playwright/test';

export class ProductCard {
  readonly name: Locator;
  readonly price: Locator;
  readonly addButton: Locator;
  readonly removeButton: Locator;

  constructor(readonly root: Locator) {
    this.name = root.getByTestId('inventory-item-name');
    this.price = root.getByTestId('inventory-item-price');
    this.addButton = root.getByRole('button', { name: 'Add to cart', exact: true });
    this.removeButton = root.getByRole('button', { name: 'Remove', exact: true });
  }

  async addToCart(): Promise<void> { await this.addButton.click(); }
  async remove(): Promise<void> { await this.removeButton.click(); }
}

// Shared by inventory, cart and order overview: one definition of the item selector.
export class ProductList {
  readonly cards: Locator;
  readonly prices: Locator;

  constructor(root: Locator) {
    this.cards = root.getByTestId('inventory-item');
    this.prices = this.cards.getByTestId('inventory-item-price');
  }

  product(name: string): ProductCard {
    return new ProductCard(this.cards.filter({ hasText: name }));
  }
}
