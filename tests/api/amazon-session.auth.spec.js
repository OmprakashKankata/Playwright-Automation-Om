const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../pages/HomePage');

test('restores the authenticated Amazon session from saved state @auth', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.navigate();

  const accountGreeting = page.locator('#nav-link-accountList-nav-line-1');
  await expect(accountGreeting).toBeVisible({ timeout: 15000 });
  await expect(accountGreeting).toContainText(/^Hello,/i);
  await expect(accountGreeting).not.toContainText(/sign in/i);
});
