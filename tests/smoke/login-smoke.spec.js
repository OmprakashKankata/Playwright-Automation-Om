const { test, expect } = require('@playwright/test');
require('dotenv').config();

const { HomePage } = require('../../pages/HomePage');
const { LoginPage } = require('../../pages/LoginPage');

test.describe('smoke', () => {
  test('@smoke @auth verifies Amazon login', async ({ page }) => {
    const email = process.env.AMAZON_EMAIL;
    const password = process.env.AMAZON_PASSWORD;

    if (!email || !password) {
      throw new Error('AMAZON_EMAIL and AMAZON_PASSWORD environment variables are required for login smoke test.');
    }

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    await homePage.navigate();
    await homePage.clickSignIn();
    await loginPage.login(email, password);


    const isAmazonUrl = /^https:\/\/www\.amazon\.in(?:\/|$)/.test(page.url());
    console.log("isAmazonUrl:", isAmazonUrl);
    expect(isAmazonUrl).toBe(true);
  
      
    });
  });
