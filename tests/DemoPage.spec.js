const { test, expect } = require('@playwright/test');
require('dotenv').config();

const { DemoPage } = require('../pages/DemoPage');

test('OpenCart: Demo Page Automated tests @web @opencart', async ({ page }) => {
  const demoPage = new DemoPage(page);

  await demoPage.navigate();
  await demoPage.clickDemo();

  await expect(page).toHaveURL(/route=cms\/demo/);

  await expect(
    page.getByRole('heading', {
      name: 'OpenCart Demonstration',
      exact: true,
    })
  ).toBeVisible();
});