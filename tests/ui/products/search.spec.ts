import { test, expect } from '../../../fixtures/test-fixtures';
import products from '../../../test-data/products.json';


test.use({ storageState: 'playwright/.auth/user.json' });

  test('NOVASHOP-05: Search narrows the grid', async ({ productPage, page }) => {
    await page.goto('/shop');
    await productPage.searchProduct('headphones');
    await expect(page.getByTestId('product-count')).toHaveText('Showing 1 of 12 products');
    await expect(page.getByTestId('product-card')).toHaveCount(1);
  });