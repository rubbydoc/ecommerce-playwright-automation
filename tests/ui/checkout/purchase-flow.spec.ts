import { test, expect } from '../../../fixtures/test-fixtures';
import users from '../../../test-data/users.json';
import products from '../../../test-data/products.json';
import contact from '../../../test-data/contact.json';
import paymentDetails from '../../../test-data/payment.json';


test('NOVASHOP-02: Buy a product end to end', async ({ loginPage, productPage, cartPage, checkoutPage, page }) => {
    await loginPage.open();
    await loginPage.login(
        users.standardUser.username,
        users.standardUser.password
    );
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
    await checkoutPage.fillPaymentDetails(paymentDetails.validCard.name, paymentDetails.validCard.number, paymentDetails.validCard.expiry, paymentDetails.validCard.cvv);
    await checkoutPage.acceptTermsAndConditions();
    await checkoutPage.placeOrder();

});