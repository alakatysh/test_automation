import { test, expect } from '@playwright/test';
import { openCatalog } from '../e2e/helpers';

// Step 7 of the lab: intentional failure, excluded from normal test:e2e.
test('diagnostic: intentional incorrect product count', async ({ page }) => {
  await openCatalog(page);
  await expect(page.getByTestId('inventory-item')).toHaveCount(7);
});
