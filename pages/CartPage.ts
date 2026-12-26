import { expect, Locator, Page } from '@playwright/test';

export class CartPage {
    // readonly product: Locator;

    constructor(private readonly page: Page) {
      

    }

    async openCart() {
        await this.page.getByTestId('cart-badge').click();
    }

    async verifyProductInCart(product: string) {
        const productCard = this.page.getByTestId('cart-item').filter({ hasText: product });
        await expect(productCard).toBeVisible();
    }

    async checkout() {
        await this.page.getByTestId('checkout-button').click();
    }

    async applyCoupon(couponCode: string) {
        await this.page.getByTestId('coupon-input').fill(couponCode);
        await this.page.getByTestId('apply-coupon').click();
    }
}