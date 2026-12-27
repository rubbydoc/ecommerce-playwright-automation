import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import users from '../test-data/users.json';


for (const role of ['demo', 'admin','slow', 'buggy'] as const) {
  setup(`sign in as ${role}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await page.getByLabel('Username').fill(`${role}_user`);
    await page.getByLabel('Password').fill('Demo@123');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByTestId('user-greeting')).toHaveText(`Hi, ${role}_user`);
    await page.context().storageState({ path: `playwright/.auth/${role}.json` });
  });
}