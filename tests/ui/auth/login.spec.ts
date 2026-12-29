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

test('NOVASHOP-07: Wrong password is rejected', async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.login(
        users.invalidUser.username,
        users.invalidUser.password
    );
    await expect(page.getByTestId('login-error')).toHaveText('Username and password do not match any user in this service');
});


test('NOVASHOP-08: Locked user cannot log in', async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.login(
        users.lockedUser.username,
        users.lockedUser.password
    );
    await expect(page.getByTestId('login-error')).toHaveText('Sorry, this user has been locked out.');

});

test('NOVASHOP-09: Empty login form', async ({ page }) => {
    await page.goto('/shop');
    await page.getByRole('button', { name: 'Sign in' }).click()
    await expect(page.getByTestId('login-error')).toHaveText('Username is required');

});


test('NOVASHOP-14: Slow user login', async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.login(
        users.slowNetworkUser.username,
        users.slowNetworkUser.password
    );

    await expect(page.getByTestId('product-card').first()).toBeVisible();

});


