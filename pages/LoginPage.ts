import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto('/shop');
  }

  async login(username: string, password: string) {
    // We'll implement this after verifying the page locators.
  }
}