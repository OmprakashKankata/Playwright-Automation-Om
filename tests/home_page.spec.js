const { test, expect } = require('@playwright/test');
require('dotenv').config();

const { HomePage } = require('../pages/HomePage');

test('Amazon: Home Page Automated tests @web @regression', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.navigate();

  await test.step('Search for Laptops with Asus and Price Filters', async () => {
    await homePage.clickAmazonLogo();
    await homePage.hoverOnFreshMenu();
    await homePage.enterSearchTerm('Laptops');
    await homePage.verifySearchResults('Laptops');

    await homePage.clickAsusCheckbox();
    const initialCount = await homePage.getResultCount();   // returns 300 (number)
    
    await homePage.decreasePriceSlider(5);
    // ... apply filters ...
    const filteredCount = await homePage.getResultCount();  // returns e.g. 150 (number)
    expect(filteredCount).toBeLessThan(initialCount);       // ✅ works
   
    await homePage.goToTodaysDeals();
    console.log('Navigated to Today\'s Deals page successfully.');
  });
});

