// @ts-check
const { defineConfig } = require('@playwright/test');
const path = require('node:path');

const authFile = path.join(__dirname, 'playwright', '.auth', 'amazon-user.json');

module.exports = defineConfig({
  testDir: './tests/api',
  timeout: 120000,
  expect: {
    timeout: 10000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html', { open: 'on-failure' }], ['list']],
  use: {
    extraHTTPHeaders: {
      Accept: 'application/json',
    },
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'auth-setup',
      testMatch: '**/auth.setup.js',
      use: {
        browserName: 'chromium',
      },
    },
    {
      name: 'chromium',
      testIgnore: ['**/auth.setup.js', '**/*.auth.spec.js'],
      use: {
        browserName: 'chromium',
      },
    },
    {
      name: 'chromium-authenticated',
      dependencies: ['auth-setup'],
      testMatch: '**/*.auth.spec.js',
      use: {
        browserName: 'chromium',
        storageState: authFile,
      },
    },
  ],
});
