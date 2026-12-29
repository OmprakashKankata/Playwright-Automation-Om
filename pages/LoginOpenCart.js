const { expect } = require('@playwright/test');

exports.LoginOpenCart = class LoginOpenCart {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('input[name="email"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('button[type="submit"]').first();
  }

  async login(email, password) {
    await this.page.goto(
      'https://www.opencart.com/index.php?route=account/login',
      {
        waitUntil: 'domcontentloaded',
        timeout: 60000,
      }
    );

    const continueShoppingButton = this.page.getByRole('button', {
      name: /continue shopping/i,
    });

    if (await continueShoppingButton.isVisible({ timeout: 2000 })) {
      await continueShoppingButton.click();
    }

    try {
      await expect(this.usernameInput).toBeVisible({ timeout: 30000 });
    } catch (error) {
      const bodyText = await this.page
        .locator('body')
        .innerText()
        .catch(() => '');

      throw new Error(
        `OpenCart login form was unavailable at ${this.page.url()}.\n` +
        `Page text: ${bodyText.slice(0, 500) || '(no page text)'}\n` +
        `Original error: ${error.message}`
      );
    }

    await this.usernameInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async verifyLoginSuccess(timeout = 15000) {
    await expect(this.page).toHaveURL(
      /route=account\/(?:account|security)(?:&|$)/,
      { timeout }
    );

    const url = new URL(this.page.url());
    const route = url.searchParams.get('route');
    const memberToken = url.searchParams.get('member_token');

    if (route === 'account/security' && !memberToken) {
      throw new Error(
        'OpenCart security account page is missing its member_token.'
      );
    }
  }
};
