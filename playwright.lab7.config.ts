import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e-lab7',
  testMatch: '**/*.spec.ts',
  timeout: 45_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  workers: 2,
  retries: 0,
  outputDir: 'playwright-lab7-results',
  reporter: [
    ['html', { open: 'never', outputFolder: 'playwright-lab7-report' }],
    ['list'],
  ],
  use: {
    baseURL: process.env.LAB7_BASE_URL || 'https://the-internet.herokuapp.com',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    acceptDownloads: true,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
