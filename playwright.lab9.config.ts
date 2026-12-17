import { defineConfig, devices } from '@playwright/test';

// The CI matrix selects one independent browser/device profile per job.
const profiles = {
  'desktop-chrome': devices['Desktop Chrome'],
  'desktop-firefox': devices['Desktop Firefox'],
  'mobile-chrome': devices['Pixel 7'],
  'mobile-safari': devices['iPhone 13'],
} as const;

const profile = process.env.LAB9_SMOKE_PROFILE;
if (profile && !(profile in profiles)) {
  throw new Error(`Unknown LAB9_SMOKE_PROFILE: ${profile}`);
}
const device = profile ? profiles[profile as keyof typeof profiles] : devices['Desktop Chrome'];
const sauce = {
  ...device,
  baseURL: 'https://www.saucedemo.com',
  testIdAttribute: 'data-test',
};

export default defineConfig({
  testDir: './tests',
  timeout: 45_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : 4,
  outputDir: 'test-results',
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results' }],
  ],
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    acceptDownloads: true,
  },
  projects: [
    {
      name: 'setup',
      testMatch: '**/auth.setup.ts',
      use: { ...sauce, storageState: { cookies: [], origins: [] } },
    },
    {
      name: profile || 'chromium',
      testMatch: profile ? '**/e2e/*.spec.ts' : ['**/e2e/*.spec.ts', '**/e2e-lab8/*.spec.ts'],
      dependencies: ['setup'],
      use: { ...sauce, storageState: '.auth/standard.json' },
    },
    ...(!profile ? [{
      name: 'internet',
      testMatch: '**/e2e-lab7/*.spec.ts',
      use: { ...devices['Desktop Chrome'], baseURL: process.env.LAB7_BASE_URL || 'https://the-internet.herokuapp.com' },
    }] : []),
  ],
});
