// @ts-check
const { defineConfig } = require('@playwright/test');
const path = require('node:path');
require('dotenv').config();

const authFile = path.resolve(
  __dirname,
  'playwright/.auth/opencart-user.json'
);

module.exports = defineConfig({
  testDir: './tests',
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
    baseURL: process.env.BASE_URL || 'https://www.opencart.com/',
    
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'opencart-auth',
      testMatch: /opencart\.auth\.setup\.js$/,
      use: {
        browserName: 'chromium',
      },
    },

    {
      name: 'chromium-opencart',
      dependencies: ['opencart-auth'],
      grep: /@opencart/,
      use: {
        browserName: 'chromium',
        storageState: authFile,
      },
    },
    
    {
      name: 'chromium',
      testIgnore: [
        '**/opencart.auth.setup.js',
        '**/*.auth.spec.js',
      ],
      grepInvert: /@opencart/,
      use: {
        browserName: 'chromium',
      },
    },
  ],
});