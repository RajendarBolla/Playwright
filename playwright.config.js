const { defineConfig } = require('@playwright/test');
const { getEnvironment } = require('./config/environments');

const environment = getEnvironment();

module.exports = defineConfig({
  testDir: './TestCases',
  globalSetup: './auth.setup.js',
  workers: process.env.CI ? 4 : undefined,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'junit.xml' }],
    ['allure-playwright'],
  ],

  use: {
    baseURL: environment.baseURL,
    testIdAttribute: 'data-test',
    headless: !!process.env.CI,
    actionTimeout: 180000,
    navigationTimeout: 180000,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        channel: process.env.CI ? undefined : 'chrome',
      },
    },
    {
      name: 'firefox',
      use: { browserName: 'firefox' },
    },
    {
      name: 'webkit',
      use: { browserName: 'webkit' },
    },
  ],
});