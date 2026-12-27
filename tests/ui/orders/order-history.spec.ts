import { test, expect } from '../../../fixtures/test-fixtures';
import { placeOrder } from '../../helpers/place-order';

test.use({ storageState: 'playwright/.auth/demo.json' });


test('NOVASHOP-06: Order appears in history', async ({ productPage, cartPage, checkoutPage, page }) => {
    await page.goto('/shop');
    await placeOrder(productPage, cartPage, checkoutPage, page);
    const orderNumber = await page.getByTestId('order-id').textContent();
    await page.getByTestId('view-orders').click();
    await expect(page).toHaveURL(/\/shop\/orders/);
    await expect(page.getByTestId('order-row').filter({ hasText: orderNumber! })).toBeVisible();
    
});