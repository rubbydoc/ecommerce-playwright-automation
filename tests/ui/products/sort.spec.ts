import { test, expect } from '../../../fixtures/test-fixtures';
import products from '../../../test-data/products.json';


test.use({ storageState: 'playwright/.auth/user.json' });

test('NOVASHOP-04: Sort products by price low to high', async ({ productPage, page }) => {
    await page.goto('/shop');
    await productPage.sortProductsByPriceLowToHigh();

    const texts = await page.getByTestId('product-price').allTextContents();
    const prices = texts.map(t => Number(t.replace(/[^\d.]/g, '')));

    expect(prices).toHaveLength(12);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));

});