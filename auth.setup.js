const fs = require('fs');
const { chromium, selectors } = require('@playwright/test');
const { getEnvironment } = require('./config/environments');
const { getCredentials } = require('./config/credentials');
const { LoginPage } = require('./Pages/LoginPage');

async function globalSetup() {
  const environment = getEnvironment();
  const credentials = getCredentials();
  const browser = await chromium.launch({
    channel: process.env.CI ? undefined : 'chrome',
    headless: !!process.env.CI,
  });

  try {
    const context = await browser.newContext({
      baseURL: environment.baseURL,
    });
    selectors.setTestIdAttribute('data-test');
    const page = await context.newPage();
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login(credentials.username, credentials.password);
    await loginPage.verifyLoginSuccessful();

    fs.mkdirSync('auth', { recursive: true });
    const storageState = await context.storageState();
    const expires = Math.floor(Date.now() / 1000) + 60 * 60;

    for (const cookie of storageState.cookies) {
      cookie.expires = expires;
    }

    fs.writeFileSync(
      'auth/storageState.json',
      JSON.stringify(storageState, null, 2)
    );
    await context.close();
  } finally {
    await browser.close();
  }
}

module.exports = globalSetup;
