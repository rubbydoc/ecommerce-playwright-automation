import { test, expect } from '../../../fixtures/test-fixtures';

test('NOVASHOP-15: Route guard while signed out', async ({ page }) => {
    await page.goto('/shop/cart');
    await expect(page).toHaveURL(/\/shop$/);
});