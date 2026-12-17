import { type Page, type Locator } from '@playwright/test';

export class DropdownPage {
  readonly dropdown: Locator;
  readonly selectedOption: Locator;
  constructor(private readonly page: Page) {
    this.dropdown = page.getByRole('combobox');
    this.selectedOption = this.dropdown.locator('option:checked');
  }
  async open(): Promise<void> { await this.page.goto('/dropdown'); }
  async select(value: string): Promise<void> { await this.dropdown.selectOption(value); }
}

export class CheckboxesPage {
  readonly boxes: Locator;
  readonly first: Locator;
  readonly second: Locator;
  constructor(private readonly page: Page) {
    this.boxes = page.getByRole('checkbox');
    this.first = this.boxes.nth(0);
    this.second = this.boxes.nth(1);
  }
  async open(): Promise<void> { await this.page.goto('/checkboxes'); }
  async setFirstChecked(): Promise<void> { await this.first.check(); }
  async setSecondUnchecked(): Promise<void> { await this.second.uncheck(); }
}

export class SliderPage {
  readonly slider: Locator;
  readonly value: Locator;
  constructor(private readonly page: Page) {
    this.slider = page.getByRole('slider');
    this.value = page.locator('#range');
  }
  async open(): Promise<void> { await this.page.goto('/horizontal_slider'); }
  async reset(): Promise<void> { await this.slider.focus(); await this.slider.press('Home'); }
  async moveRight(steps: number): Promise<void> {
    for (let i = 0; i < steps; i++) await this.slider.press('ArrowRight');
  }
}
