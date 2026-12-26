import { test, expect } from '../../../fixtures/test-fixtures';
import users from '../../../test-data/users.json';

test('NOVASHOP-01: Login with valid standard user', async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.login(
        users.standardUser.username, 
        users.standardUser.password
    );
    await expect(page).toHaveURL(/\/shop\/products$/);
    await expect(page.getByTestId('product-card')).toHaveCount(12);
 });