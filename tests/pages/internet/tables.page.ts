import { type Page, type Locator } from '@playwright/test';

export class TablesPage {
  readonly table: Locator;
  readonly rows: Locator;
  readonly names: Locator;
  readonly amounts: Locator;
  private readonly lastNameHeader: Locator;
  constructor(private readonly page: Page) {
    this.table = page.locator('#table1');
    this.rows = this.table.locator('tbody tr');
    this.names = this.rows.locator('td:first-child');
    this.amounts = this.rows.locator('td:nth-child(4)');
    this.lastNameHeader = this.table.getByRole('columnheader', { name: 'Last Name', exact: true });
  }
  async open(): Promise<void> { await this.page.goto('/tables'); }
  rowByLastName(name: string): Locator {
    return this.rows.filter({ has: this.page.getByRole('cell', { name, exact: true }) });
  }
  cell(row: Locator, text: string): Locator { return row.getByRole('cell', { name: text, exact: true }); }
  async sortByLastName(): Promise<void> { await this.lastNameHeader.click(); }
}
