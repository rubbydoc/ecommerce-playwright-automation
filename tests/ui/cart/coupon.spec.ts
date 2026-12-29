import { test, expect } from '../../../fixtures/test-fixtures';
import products from '../../../test-data/products.json';

// Uses the saved login from auth.setup.ts
test.use({ storageState: 'playwright/.auth/demo.json' });



test('NOVASHOP-03: Apply SAVE10 coupon', async ({ productPage, cartPage, page }) => {
    await page.goto('/shop');
    await productPage.addToCart(products.headphones.name);
    await cartPage.openCart();
    await expect(page.getByTestId('cart-item')).toHaveCount(1);
    await cartPage.applyCoupon('SAVE10');
    await expect(page.getByTestId('coupon-message')).toHaveText('SAVE10 applied — 10% off your order');

    const getAmount = async (id: string) =>
        Number((await page.getByTestId(id).innerText()).replace(/[^0-9.]/g, ''));

    const subtotal = await getAmount('subtotal');
    const discount = await getAmount('discount');
    expect(discount).toBeCloseTo(subtotal * 0.1, 2);
    expect(await getAmount('total')).toBeLessThan(subtotal);


});

test('NOVASHOP-10: Invalid coupon code', async ({ productPage, cartPage, page }) => {
    await page.goto('/shop');
    await productPage.addToCart(products.headphones.name);
    await cartPage.openCart();
    await expect(page.getByTestId('cart-item')).toHaveCount(1);
    await cartPage.applyCoupon('ABC123');
    await expect(page.getByTestId('coupon-message')).toHaveText('“ABC123” is not a valid coupon');

});


test('NOVASHOP-13: FLAT20 below the $100 threshold', async ({ productPage, cartPage, page }) => {
    await page.goto('/shop');
    await productPage.addToCart('Lumen Desk Lamp');
    await cartPage.openCart();
    await expect(page.getByTestId('cart-item')).toHaveCount(1);
    await cartPage.applyCoupon('FLAT20');
    await expect(page.getByTestId('coupon-message')).toHaveText('FLAT20 needs a subtotal of at least $100');

});



