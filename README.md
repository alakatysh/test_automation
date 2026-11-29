# Автоматизація тестування

Навчальний проєкт з автоматизації модульного, інтеграційного, API та E2E-тестування програмного забезпечення.

**Варіант:** 11.

## Технології

TypeScript, Node.js, Express, Vitest, MSW, Supertest, Postman/Newman, Playwright.

## Структура проєкту

- `src/` — вихідний код застосунку та бізнес-логіка.
- `tests/` — модульні та інтеграційні тести.
- `tests/e2e/` — тести вебінтерфейсу SauceDemo.
- `tests/e2e-experiments/` — експерименти з очікуванням і діагностикою.
- `postman/` — колекція запитів для тестування REST API.

## Встановлення

```bash
npm install
npx playwright install chromium firefox
```

## Запуск тестів

```bash
npm test
npx playwright test
npx playwright show-report
```

Для перевірки REST API запустіть `npm start`, а в окремому терміналі — `npx newman run postman/orders.postman_collection.json`.
