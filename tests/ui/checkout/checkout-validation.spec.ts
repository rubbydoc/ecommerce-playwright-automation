import { test, expect } from '../../../fixtures/test-fixtures';
import products from '../../../test-data/products.json';

test.use({ storageState: 'playwright/.auth/demo.json' });


test('NOVASHOP-12: Checkout with empty form', async ({ productPage, cartPage, checkoutPage, page }) => {
    await page.goto('/shop');
    await productPage.addToCart(products.headphones.name);
    await cartPage.openCart();
    await expect(page.getByTestId('cart-item')).toHaveCount(1);
    await cartPage.checkout();
    await checkoutPage.placeOrder();
    await expect(page.getByTestId('form-errors')).toHaveText('Please fix 13 errors below.');

});