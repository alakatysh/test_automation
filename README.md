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

## Лабораторна № 9 — Docker та CI/CD (варіант 11)

Використано Playwright 1.65.1 (точна версія в package-lock.json) та
`mcr.microsoft.com/playwright:v1.65.1-noble`. Новий конфіг не змінює
сценарії запуску попередніх робіт.

### Локальна перевірка (macOS / Linux)

```bash
npm ci
npx playwright --version
npx playwright install chromium firefox webkit
npm run lint
npm run typecheck
npm test
time npm run test:lab9
npx playwright show-report playwright-report
npm run allure:generate
npm run allure:open
```

Для Allure потрібна Java (наприклад, 17). Перед новим незалежним запуском
видаліть попередні результати Allure: `rm -rf allure-results`.

Три критичні сценарії позначено `@smoke`. Окремий сценарій setup
створює стан автентифікації і виконується як залежність.

```bash
npm run test:lab9:smoke
npm run test:lab9 -- --grep-invert @smoke
for profile in desktop-chrome desktop-firefox mobile-chrome mobile-safari; do
  LAB9_SMOKE_PROFILE="$profile" npm run test:lab9:smoke
done
```

Профілі: Desktop Chrome, Desktop Firefox, Pixel 7 (Chromium), iPhone 13 (WebKit).
Кожен профіль у CI запускається в окремому контейнері, тому `.auth/standard.json`
не конфліктує між профілями або шардами.

### Docker

```bash
docker build -t shop-tests .
mkdir -p playwright-report test-results allure-results
time docker run --rm --init --ipc=host \
  -v "$(pwd)/playwright-report:/app/playwright-report" \
  -v "$(pwd)/test-results:/app/test-results" \
  -v "$(pwd)/allure-results:/app/allure-results" \
  shop-tests
```

Окремо зафіксуйте час побудови й повторного запуску вже зібраного образу.

### GitHub Actions

`quick` → `smoke-matrix` (4 профілі) → `smoke` (агрегація результатів)
→ `regression` (4 паралельні шарди) → `report`.

- Quick: ESLint, TypeScript і Vitest.
- Smoke: якщо впав хоча б один профіль, перевірка `smoke` червона.
- Regression: `fail-fast: false`; усі шарди завершуються незалежно.
- Report: навіть після падіння регресії об'єднує blob-звіти в HTML і
  формує Allure-звіт із результатів чотирьох шардів.
- Артефакти зберігаються 7 днів. Для помилок також є скриншоти й trace.zip.
- Для порівняння часу: Actions → Lab 9 Tests → Run workflow → compare.
  У Summary кожного шарду й unsharded наведено час прогону. Паралельний
  час — максимум часів шардів, а не їхня сума.

### Діагностика навмисного падіння

1. Після зеленого прогону створіть гілку `feature/lab-9-diagnostic`.
2. У `tests/e2e/inventory.spec.ts` в тесті «каталог містить шість товарів»
   замініть лише `toHaveCount(6)` на `toHaveCount(7)`.
3. Закомітьте та надішліть гілку. Push автоматично запустить workflow.
4. В Actions відкрийте невдалий прогін, *не запускаючи тести локально*.
   Завантажте `full-report`, розпакуйте його, відкрийте звіт командою
   `npx playwright show-report /шлях/до/розпакованого/full-report`.
5. Знайдіть тест, Expected 7 / Received 6, вкладення CI shard та screenshot.
6. У відповідному `diagnostics-N` знайдіть `trace.zip` і відкрийте:
   `npx playwright show-trace /шлях/до/trace.zip`.
7. Запишіть фактичний час від відкриття Actions до встановлення причини,
   зробіть скриншоти HTML та Allure. Не зливайте діагностичну гілку.

У Settings → Branches / Branch protection rules (або Rules → Rulesets)
для main увімкніть обов'язкові перевірки **quick** і **smoke**, а
`regression` не позначайте required. Спочатку має бути хоча б один прогін,
щоб назви перевірок з'явилися в списку. PR відкривайте з feature/lab-9 до main,
але не зливайте до завершення перевірки.
