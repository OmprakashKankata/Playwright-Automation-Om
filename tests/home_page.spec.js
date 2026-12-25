const { test, expect } = require('@playwright/test');
require('dotenv').config();

const { HomePage } = require('../pages/HomePage');

test('Amazon: Home Page Automated tests @web @regression', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.navigate();

  await test.step('Search for Laptops with All Prime if available and Price Filter', async () => {
    await homePage.clickAmazonLogo();
    await homePage.hoverOnFreshMenu();
    await homePage.enterSearchTerm('Laptops');
    await homePage.verifySearchResults('Laptops');

    await homePage.clickAllPrimeFilter();
    const priceFilterApplied = await homePage.decreasePriceSlider(5);
    expect(priceFilterApplied).toBe(true);
    await expect(page).toHaveURL(/p_36/i);

    const resultCount = await homePage.getResultCount();
    expect(resultCount).toBeGreaterThan(0);
   
    await homePage.goToTodaysDeals();
    console.log('Navigated to Today\'s Deals page successfully.');

    await homePage.clickAlexaForShopping();
    
  });
});

