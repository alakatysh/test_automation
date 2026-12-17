import { test, expect } from '../fixtures/internet';

test.describe('Діалоги JavaScript', () => {
  test.beforeEach(async ({ dialogsPage }) => { await dialogsPage.open(); });
  test('просте повідомлення alert', async ({ dialogsPage }) => {
    const observed = await dialogsPage.acceptAlert();
    await expect(dialogsPage.result).toHaveText('You successfully clicked an alert');
    expect(observed).toEqual({ type: 'alert', message: 'I am a JS Alert' });
  });
  test('скасування підтвердження confirm', async ({ dialogsPage }) => {
    await dialogsPage.cancelConfirm();
    await expect(dialogsPage.result).toHaveText('You clicked: Cancel');
  });
  test('введення значення у prompt', async ({ dialogsPage }) => {
    const value = 'Тестове значення';
    await dialogsPage.answerPrompt(value);
    await expect(dialogsPage.result).toHaveText(`You entered: ${value}`);
  });
});
