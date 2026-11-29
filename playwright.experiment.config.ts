import { defineConfig } from '@playwright/test';
import base from './playwright.config';

// Keep intentional failures and fixed delays out of the regular suite.
export default defineConfig(base, {
  testDir: './tests/e2e-experiments',
  outputDir: 'playwright-experiment-results',
  fullyParallel: false,
  workers: 1,
  reporter: [
    ['html', { open: 'never', outputFolder: 'playwright-experiment-report' }],
    ['list'],
  ],
});
