import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import users from '../test-data/users.json';

setup('log in as standard user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(users.standardUser.username, users.standardUser.password);
  await expect(page).toHaveURL(/\/shop\/products$/);
  await page.context().storageState({ path: 'playwright/.auth/user.json' });
});