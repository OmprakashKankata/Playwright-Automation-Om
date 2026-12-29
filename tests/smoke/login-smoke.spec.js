const { test, expect } = require('@playwright/test');
require('dotenv').config();


const { LoginOpenCart } = require('../../pages/LoginOpenCart');

test.describe('smoke', () => {
  test('@smoke @auth verifies OpenCart login', async ({ page }) => {
    const email = process.env.OPEN_CART_EMAIL;
    const password = process.env.OPEN_CART_PASSWORD;

    if (!email || !password) {
      throw new Error('OPEN_CART_EMAIL and OPEN_CART_PASSWORD environment variables are required for login smoke test.');
    }

    const loginOpenCart = new LoginOpenCart(page);

    await loginOpenCart.login(email, password);

await expect(page).toHaveURL(
  /route=account\/account/,
  { timeout: 15000 }
);

    //verify header text after login
    await expect(
  page.locator("//img[@title='OpenCart - Features']")
).toBeVisible({ timeout: 15000 });
      
    });
  });
