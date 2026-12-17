import { defineConfig, devices } from '@playwright/test';

const sauce = {
  ...devices['Desktop Chrome'],
  baseURL: 'https://www.saucedemo.com',
  testIdAttribute: 'data-test',
};

export default defineConfig({
  testDir: './tests',
  timeout: 45_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  workers: 4,
  retries: 0,
  outputDir: 'playwright-lab8-results',
  reporter: [['html', { open: 'never', outputFolder: 'playwright-lab8-report' }], ['list']],
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    acceptDownloads: true,
  },
  projects: [
    { name: 'setup', testMatch: '**/auth.setup.ts', repeatEach: 1,
      use: { ...sauce, storageState: { cookies: [], origins: [] } } },
    { name: 'chromium', testMatch: ['**/e2e/*.spec.ts', '**/e2e-lab8/*.spec.ts'],
      dependencies: ['setup'], use: { ...sauce, storageState: '.auth/standard.json' } },
    { name: 'internet', testMatch: '**/e2e-lab7/*.spec.ts',
      use: { ...devices['Desktop Chrome'], baseURL: process.env.LAB7_BASE_URL || 'https://the-internet.herokuapp.com' } },
  ],
});
