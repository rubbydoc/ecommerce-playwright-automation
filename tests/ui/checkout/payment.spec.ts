import { test, expect } from '../../../fixtures/test-fixtures';
import products from '../../../test-data/products.json';

import contact from '../../../test-data/contact.json';
import paymentDetails from '../../../test-data/payment.json';


test.use({ storageState: 'playwright/.auth/demo.json' });


test('NOVASHOP-11: Declined card', async ({ productPage, cartPage, checkoutPage, page }) => {
    await page.goto('/shop');
    await productPage.addToCart(products.headphones.name);
    await cartPage.openCart();
    await expect(page.getByTestId('cart-item')).toHaveCount(1);
    await cartPage.checkout();
    await checkoutPage.fillContactDetails(
        contact.firstName,
        contact.lastName,
        contact.email,
        contact.phone,
        contact.streetAddress,
        contact.city,
        contact.state,
        contact.zipCode
    );

    await checkoutPage.chooseShippingMethod();
    await checkoutPage.fillPaymentDetails(
        paymentDetails.declinedCard.name,
        paymentDetails.declinedCard.number,
        paymentDetails.declinedCard.expiry,
        paymentDetails.declinedCard.cvv
    );
    await checkoutPage.acceptTermsAndConditions();
    await checkoutPage.placeOrder();
    await expect(page.getByTestId('payment-error')).toHaveText('Your card was declined. Try a different card or choose Cash on delivery.');

});