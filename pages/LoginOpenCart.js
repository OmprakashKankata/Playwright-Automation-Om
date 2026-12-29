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
};
