const { test, expect } = require('@playwright/test');
require('dotenv').config();

const { HomePage } = require('../pages/HomePage');

test('OpenCart: Home Page Automated tests @web @opencart', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.navigate();

  await test.step('Features click', async () => {
    await homePage.verifyTitle();
    await expect(page.url()).toContain('https://www.opencart.com/');

    //click on Features
    await homePage.clickFeatures();

    // i want to verify the text on the page after clicking on Features

    await expect(page.locator("//h1[text()='OpenCart Features']")).toBeVisible({ timeout: 15000 });
    console.log('Features page is visible');

    
    
  });
});

