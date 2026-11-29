import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  retries: 0,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 10_000,
  },
  projects: [
    { name: 'setup', testMatch: '**/auth.setup.ts', repeatEach: 1,
      use: { ...devices['Desktop Chrome'], storageState: { cookies: [], origins: [] } } },
    { name: 'chromium', testMatch: '**/e2e/*.spec.ts', dependencies: ['setup'],
      use: { ...devices['Desktop Chrome'], storageState: '.auth/standard.json' } },
    { name: 'firefox', testMatch: '**/e2e/*.spec.ts', dependencies: ['setup'],
      use: { ...devices['Desktop Firefox'], storageState: '.auth/standard.json' } },
  ],
});
