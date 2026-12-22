const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;

    this.username = page.getByTestId('username');
    this.password = page.getByTestId('password');
    this.loginButton = page.getByRole('button', { name: 'Login' });

    this.shoppingCart = page.getByTestId('shopping-cart-link');
    this.productSort = page.getByTestId('product-sort-container');
    this.title = page.getByTestId('title');
  }

  async navigate() {
    await this.page.goto('/');
  }

  async login(username, password) {
    await expect(this.username).toBeVisible();
    await this.username.fill(username);

    await expect(this.password).toBeVisible();
    await this.password.fill(password);

    await this.loginButton.click();
  }

  async verifyLoginSuccessful() {
    await expect(this.shoppingCart).toBeVisible();
    await expect(this.productSort).toBeVisible();
    await expect(this.title).toBeVisible();
  }
}

module.exports = { LoginPage };