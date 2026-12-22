const { test } = require('../Fixtures/ui.fixture');

test('Login with valid credentials', async ({
  loginPage,
  credentials,
}) => {
  await loginPage.navigate();
  await loginPage.login(credentials.username, credentials.password);
  await loginPage.verifyLoginSuccessful();
});