import { test, expect } from '../fixtures/internet';

test.describe('Елементи форм', () => {
  test('вибір значення у випадному списку', async ({ dropdownPage }) => {
    await dropdownPage.open();
    await dropdownPage.select('2');
    await expect(dropdownPage.dropdown).toHaveValue('2');
    await expect(dropdownPage.selectedOption).toHaveText('Option 2');
  });

  test('керування станом прапорців', async ({ checkboxesPage }) => {
    await checkboxesPage.open();
    await expect(checkboxesPage.boxes).toHaveCount(2);
    await checkboxesPage.setFirstChecked();
    await checkboxesPage.setSecondUnchecked();
    await expect(checkboxesPage.first).toBeChecked();
    await expect(checkboxesPage.second).not.toBeChecked();
  });

  test('переміщення повзунка клавіатурою', async ({ sliderPage }) => {
    await sliderPage.open();
    await sliderPage.reset();
    await expect(sliderPage.slider).toHaveValue('0');
    await sliderPage.moveRight(3);
    await expect(sliderPage.slider).toHaveValue('1.5');
    await expect(sliderPage.value).toHaveText('1.5');
  });
});
