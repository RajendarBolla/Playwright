const { test: base, expect } = require('@playwright/test');
const { getCredentials } = require('../config/credentials');
const { LoginPage } = require('../Pages/LoginPage');
const { InventoryPage } = require('../Pages/InventoryPage');
const { CartPage } = require('../Pages/CartPage');
const { CheckoutPage } = require('../Pages/CheckoutPage');

const test = base.extend({
  credentials: [
    async ({}, use) => {
      await use(getCredentials());
    },
    { scope: 'worker' },
  ],
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  authenticatedPage: async ({ loginPage, credentials }, use) => {
    await loginPage.navigate();
    await loginPage.login(credentials.username, credentials.password);
    await loginPage.verifyLoginSuccessful();
    await use(loginPage.page);
  },
});

module.exports = { test, expect };
