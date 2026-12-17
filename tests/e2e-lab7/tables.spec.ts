import { test, expect } from '../fixtures/internet';

test.describe('Таблиці даних', () => {
  test.beforeEach(async ({ tablesPage }) => {
    await tablesPage.open();
    await expect(tablesPage.rows).toHaveCount(4);
  });

  test('таблиця містить чотири рядки', async ({ tablesPage }) => {
    await expect(tablesPage.table).toBeVisible();
    await expect(tablesPage.rows).toHaveCount(4);
  });

  test('пошук рядка за прізвищем', async ({ tablesPage }) => {
    const row = tablesPage.rowByLastName('Conway');
    await expect(row).toHaveCount(1);
    await expect(tablesPage.cell(row, 'tconway@earthlink.net')).toBeVisible();
    await expect(tablesPage.cell(row, '$50.00')).toBeVisible();
  });

  test('сортування за прізвищем упорядковує стовпець', async ({ tablesPage }) => {
    await expect(tablesPage.names).toHaveCount(4);
    const expected = (await tablesPage.names.allTextContents()).map(name => name.trim()).sort();
    await tablesPage.sortByLastName();
    await expect(tablesPage.names).toHaveText(expected);
  });

  test('сума значень стовпця Due дорівнює 251 долару', async ({ tablesPage }) => {
    await expect(tablesPage.amounts).toHaveCount(4);
    const texts = await tablesPage.amounts.allTextContents();
    const total = texts.map(text => Number(text.replace('$', '').trim())).reduce((sum, value) => sum + value, 0);
    expect(total).toBeCloseTo(251, 2);
  });
});
