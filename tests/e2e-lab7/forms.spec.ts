import { test, expect } from '@playwright/test';

test.describe('Елементи форм', () => {
  test('вибір значення у випадному списку', async ({ page }) => {
    await page.goto('/dropdown');
    const dropdown = page.getByRole('combobox');

    await dropdown.selectOption('2');

    await expect(dropdown).toHaveValue('2');
    await expect(dropdown.locator('option:checked')).toHaveText('Option 2');
  });

  test('керування станом прапорців', async ({ page }) => {
    await page.goto('/checkboxes');
    const boxes = page.getByRole('checkbox');
    await expect(boxes).toHaveCount(2);

    // Прапорці не мають індивідуальних доступних назв.
    const first = boxes.nth(0);
    const second = boxes.nth(1);
    await first.check();
    await second.uncheck();

    await expect(first).toBeChecked();
    await expect(second).not.toBeChecked();
  });

  test('переміщення повзунка клавіатурою', async ({ page }) => {
    await page.goto('/horizontal_slider');
    const slider = page.getByRole('slider');

    // Home задає початкове значення без зміни позиції мишею.
    await slider.focus();
    await slider.press('Home');
    await expect(slider).toHaveValue('0');
    for (let i = 0; i < 3; i++) {
      await slider.press('ArrowRight');
    }

    await expect(slider).toHaveValue('1.5');
    await expect(page.locator('#range')).toHaveText('1.5');
  });
});
