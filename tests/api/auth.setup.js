require('dotenv').config();

const fs = require('node:fs/promises');
const path = require('node:path');
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../pages/HomePage');
const { LoginPage } = require('../../pages/LoginPage');

const authFile = path.resolve(__dirname, '../../playwright/.auth/amazon-user.json');
const verificationChallenge = /captcha|robot check|verification code|one[- ]time password|security challenge|verify your identity/i;

test('authenticate Amazon account and save browser state @auth', async ({ page }) => {
  await fs.rm(authFile, { force: true });

  const email = process.env.AMAZON_EMAIL;
  const password = process.env.AMAZON_PASSWORD;
  if (!email || !password) {
    throw new Error('Set AMAZON_EMAIL and AMAZON_PASSWORD before running authenticated tests.');
  }

  await fs.mkdir(path.dirname(authFile), { recursive: true });

  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);

  await homePage.navigate();
  await homePage.verifyTitle();
  await homePage.clickSignIn();
  await loginPage.verifySignInPage();
  await loginPage.login(email, password, { skipOnChallenge: false });

  const pageText = (await page.locator('body').innerText()).toLowerCase();
  if (verificationChallenge.test(pageText)) {
    throw new Error('Amazon presented a verification challenge; no authenticated state was saved.');
  }

  const accountGreeting = page.locator('#nav-link-accountList-nav-line-1');
  await expect(accountGreeting).toBeVisible({ timeout: 15000 });
  await expect(accountGreeting).toContainText(/^Hello,/i);
  await expect(accountGreeting).not.toContainText(/sign in/i);

  await page.context().storageState({ path: authFile });
});
