import { test, expect } from '@playwright/test';

test('scenario preset identifies its source and keeps the strict cap', async ({ page }) => {
  await page.goto('/scenarios?preset=rec01');
  await expect(page.getByText('Synthetic pilot data', { exact: true }).first()).toBeVisible();
  await expect(page.locator('#main-content').getByText(/This browser simulation uses synthetic data/)).toBeVisible();
  await expect(page.getByText(/97 seats/).first()).toBeVisible();
  await expect(page.locator('body')).not.toContainText(/MSDE Verified|Real Donor Analysis/i);
});
