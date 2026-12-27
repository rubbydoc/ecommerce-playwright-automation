import { test, expect } from '../../../fixtures/test-fixtures';
import { placeOrder } from '../../helpers/place-order';

test.use({ storageState: 'playwright/.auth/demo.json' });


test('NOVASHOP-02: Buy a product end to end', async ({ productPage, cartPage, checkoutPage, page }) => {
    await page.goto('/shop');
    await placeOrder(productPage, cartPage, checkoutPage, page);
   
});