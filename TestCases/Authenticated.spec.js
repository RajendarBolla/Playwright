const { test, expect } = require('@playwright/test');

test.use({ storageState: 'auth/storageState.json' });

test('Reuse an authenticated session', async ({ page }) => {
  await page.goto('/inventory.html');
  await expect(page.getByTestId('shopping-cart-link')).toBeVisible();
});
