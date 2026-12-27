import { expect, Page } from '@playwright/test';
import products from '../../test-data/products.json';
import contact from '../../test-data/contact.json';
import paymentDetails from '../../test-data/payment.json';

import { CheckoutPage } from '../../pages/CheckoutPage';
import { CartPage } from '../../pages/CartPage';
import { ProductPage } from '../../pages/ProductPage';

export async function placeOrder(
    productPage: ProductPage,
    cartPage: CartPage,
    checkoutPage: CheckoutPage,
    page: Page
) {
    await productPage.addToCart(products.headphones.name);
    await cartPage.openCart();
    await cartPage.verifyProductInCart(products.headphones.name);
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
        paymentDetails.validCard.name,
        paymentDetails.validCard.number,
        paymentDetails.validCard.expiry,
        paymentDetails.validCard.cvv
    );
    await checkoutPage.acceptTermsAndConditions();
    await checkoutPage.placeOrder();
    await expect(page.getByTestId('order-id')).toHaveText(/NS-\d+/);
}