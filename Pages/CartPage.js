const { expect } = require('@playwright/test');

class CartPage {
  constructor(page) {
    this.page = page;

    this.checkoutButton = page.getByTestId('checkout');
    this.cartItems = page.getByTestId('inventory-item');
  }

  async verifyProductInCart(productName) {
    const cartItem = this.cartItems.filter({ hasText: productName });
    await expect(cartItem).toContainText(productName);
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };
