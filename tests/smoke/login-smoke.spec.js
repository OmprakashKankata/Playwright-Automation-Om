const { test } = require('@playwright/test');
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
    await loginOpenCart.verifyLoginSuccess();
      
    });
  });
