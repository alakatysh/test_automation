# Автоматизація тестування

Навчальний проєкт модульного, інтеграційного, API та E2E-тестування. Варіант 11.

**Технології:** TypeScript, Node.js, Express, Vitest, MSW, Supertest, Newman, Playwright, Faker.

## Структура

- `src/` — код застосунку.
- `tests/` — тести; `pages/`, `components/`, `fixtures/`, `data/` — Page Object Model та тестова інфраструктура.
- `tests/e2e/`, `tests/e2e-lab7/`, `tests/e2e-lab8/` — UI-тести SauceDemo та The Internet.
- `tests/e2e-experiments/` — окремі експерименти з очікуванням і діагностикою.
- `postman/` — колекція REST API.

## Встановлення та запуск

```bash
npm ci
npx playwright install chromium firefox
npm test
npx playwright test
npm run test:lab7
npm run test:lab8
npm run test:lab8 -- --workers=4 --repeat-each=5
npx playwright show-report playwright-lab8-report
```

Для REST API запустіть `npm start`, а в іншому терміналі — `npx newman run postman/orders.postman_collection.json`.
