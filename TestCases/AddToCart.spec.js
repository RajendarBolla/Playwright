const { test } = require('../Fixtures/ui.fixture');

test('Add a product to the cart', async ({
  authenticatedPage,
  inventoryPage,
  cartPage,
}) => {
  await inventoryPage.addProductToCart('Sauce Labs Backpack');
  await inventoryPage.verifyProductAddedToCart(1);

  await inventoryPage.openCart();
  await cartPage.verifyProductInCart('Sauce Labs Backpack');
});
