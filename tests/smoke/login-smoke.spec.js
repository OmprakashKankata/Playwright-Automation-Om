const { test, expect } = require('@playwright/test');
require('dotenv').config();

const { HomePage } = require('../../pages/HomePage');
const { LoginPage } = require('../../pages/LoginPage');

test.describe('smoke', () => {
  test('@smoke verifies Amazon login', async ({ page }) => {
    const email = process.env.AMAZON_EMAIL;
    const password = process.env.AMAZON_PASSWORD;

    test.skip(!email || !password, 'Set AMAZON_EMAIL and AMAZON_PASSWORD in GitHub Secrets or your local .env file');

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    await homePage.navigate();
    await homePage.clickSignIn();
    await loginPage.login(email, password);

    await expect(page.locator('#nav-link-accountList-nav-line-1')).toContainText(/^Hello,/i, {
      timeout: 15000,
    });
  });
});
