require('dotenv').config();

const fs = require('node:fs/promises');
const path = require('node:path');
const { test, expect } = require('@playwright/test');
const { LoginOpenCart } = require('../../pages/LoginOpenCart');

const authFile = path.resolve(
  __dirname,
  '../../playwright/.auth/opencart-user.json'
);

test('authenticate OpenCart and save browser state @auth', async ({
  page,
  context,
}) => {
  const email = process.env.OPEN_CART_EMAIL;
  const password = process.env.OPEN_CART_PASSWORD;

  if (!email || !password) {
    throw new Error(
      'OPEN_CART_EMAIL and OPEN_CART_PASSWORD are required.'
    );
  }

  const loginPage = new LoginOpenCart(page);

  await loginPage.login(email, password);

  await expect(page).toHaveURL(
    /route=account\/account/,
    { timeout: 15000 }
  );

  await fs.mkdir(path.dirname(authFile), { recursive: true });
  await context.storageState({ path: authFile });
});