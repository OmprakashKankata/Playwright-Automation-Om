const { test } = require('@playwright/test');
require('dotenv').config();

const { HomePage } = require('../pages/HomePage');
const { LoginPage } = require('../pages/LoginPage');
const { GiftCardPage } = require('../pages/GiftCardPage');

test('Amazon: Gift Cards → Verify page text @e2e @auth', async ({ page }) => {
  const email = process.env.AMAZON_EMAIL;
  const password = process.env.AMAZON_PASSWORD;

  if (!email || !password) {
    throw new Error('AMAZON_EMAIL and AMAZON_PASSWORD environment variables are required for gift card test.');
  }

  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);
  const giftCardPage = new GiftCardPage(page);

  await homePage.navigate();
  await homePage.verifyTitle();
  await homePage.clickSignIn();
  await loginPage.verifySignInPage();
  await loginPage.login(email, password);

  await test.step('Verify Gift Card page text', async () => {
    await homePage.goToGiftCards();
    await giftCardPage.clickAddGiftCard();
    await giftCardPage.verifyGiftcardPage('Add to Amazon Pay Balance');
  });
});