const { expect } = require('@playwright/test');

exports.LoginOpenCart = class LoginOpenCart {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('input[name="email"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('button[type="submit"]').first();
  }

  async login(email, password) {
    await this.page.goto('https://www.opencart.com/index.php?route=account/login');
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
