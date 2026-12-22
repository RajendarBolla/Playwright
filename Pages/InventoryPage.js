const { expect } = require('@playwright/test');

class InventoryPage {
  constructor(page) {
    this.page = page;

    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  async addProductToCart(productName) {
    const product = this.page
      .getByTestId('inventory-item')
      .filter({ hasText: productName });

    await product.getByRole('button', { name: 'Add to cart' }).click();
  }

  async verifyProductAddedToCart(expectedCount) {
    await expect(this.cartBadge).toHaveText(String(expectedCount));
  }

  async openCart() {
    await this.cartLink.click();
  }
}

module.exports = { InventoryPage };
