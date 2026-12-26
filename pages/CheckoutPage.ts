import type { Locator, Page } from '@playwright/test';

export class CheckoutPage {
    // readonly product: Locator;

    constructor(private readonly page: Page) {
        // this.product = page.getByTestId('product-card');

    };


    async fillContactDetails(
        firstName: string,
        lastName: string,
        email: string,
        phone: string,
        streetAddress: string,
        city: string,
        state: string,
        zipCode: string
    ) {
        await this.page.getByLabel('First Name').fill(firstName);
        await this.page.getByLabel('Last Name').fill(lastName);
        await this.page.getByLabel('Email').fill(email);
        await this.page.getByLabel('Phone').fill(phone);
        await this.page.getByLabel('Street address').fill(streetAddress);
        await this.page.getByLabel('City').fill(city);
        await this.page.getByLabel('State').selectOption(state);
        await this.page.getByLabel('Zip Code').fill(zipCode);
    }

    async fillPaymentDetails(name: string, number: string, expiry: string, cvv: string) {
        await this.page.getByLabel('Name on card').fill(name);
        await this.page.getByLabel('Card number').fill(number);
        await this.page.getByLabel('Expiry').fill(expiry);
        await this.page.getByLabel('CVV').fill(cvv);
        await this.page.getByTestId('payment-card').check();


    }

    async chooseShippingMethod() {
        await this.page.getByTestId('shipping-standard').check();
    }

    async acceptTermsAndConditions() {
        await this.page.getByTestId('accept-terms').check();
    }

    async placeOrder() {
        await this.page.getByRole('button', { name: 'Place Order' }).click();
    }
}