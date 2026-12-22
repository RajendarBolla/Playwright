const { test } = require('../Fixtures/ui.fixture');

const customer = {
  firstName: 'John',
  lastName: 'Doe',
  postalCode: '12345',
};

test('Place an order', async ({
  authenticatedPage,
  inventoryPage,
  cartPage,
  checkoutPage,
}) => {
  await inventoryPage.addProductToCart('Sauce Labs Backpack');
  await inventoryPage.openCart();

  await cartPage.verifyProductInCart('Sauce Labs Backpack');
  await cartPage.proceedToCheckout();

  await checkoutPage.enterCustomerInformation(customer);
  await checkoutPage.finishOrder();
  await checkoutPage.verifyOrderPlaced();
});
