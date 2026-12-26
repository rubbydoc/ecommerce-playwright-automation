import type { Locator, Page } from '@playwright/test';

export class ProductPage {
    readonly product: Locator;

    constructor(private readonly page: Page) {
        this.product = page.getByTestId('product-card');
    }

    async addToCart(product: string) {
        const productCard = this.product.filter({ hasText: product });
        await productCard.getByRole('button', { name: 'Add to cart' }).click();
    }

    async sortProductsByPriceLowToHigh() {
        await this.page.getByRole('combobox', {name:'Sort by'}).selectOption('price-asc');
    }

    async searchProduct(product: string) {
        await this.page.getByPlaceholder('Search products…').fill(product);
    }
}