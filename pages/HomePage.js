const { expect } = require('@playwright/test');

exports.HomePage = class HomePage {
  constructor(page) {
    this.page = page;
    this.features = page.locator("(//a[normalize-space()='Features'])[1]");
  
  } 

  async navigate() {
    await this.page.goto('/', {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });

    // Handle "Continue Shopping" interstitial if it appears
    await this.page
      .getByRole('button', { name: /continue shopping/i })
      .click({ timeout: 2000 })
      .catch(() => {});
  }

  async verifyTitle() {
    await expect(this.page).toHaveTitle(/OpenCart|Online Shopping/);
    const title = await this.page.title();
  }

  async clickFeatures() {
    await this.features.click();
  }


}