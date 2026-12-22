# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> Login with valid credentials
- Location: TestCases\login.spec.js:3:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator:  getByTestId('product-sort-container')
Expected: visible
Received: undefined

```

# Test source

```ts
  1  | const { expect } = require('@playwright/test');
  2  | 
  3  | class LoginPage {
  4  |   constructor(page) {
  5  |     this.page = page;
  6  | 
  7  |     this.username = page.getByTestId('username');
  8  |     this.password = page.getByTestId('password');
  9  |     this.loginButton = page.getByRole('button', { name: 'Login' });
  10 | 
  11 |     this.shoppingCart = page.getByTestId('shopping-cart-link');
  12 |     this.productSort = page.getByTestId('product-sort-container');
  13 |     this.title = page.getByTestId('title');
  14 |   }
  15 | 
  16 |   async navigate() {
  17 |     await this.page.goto('/');
  18 |   }
  19 | 
  20 |   async login(username, password) {
  21 |     await expect(this.username).toBeVisible();
  22 |     await this.username.fill(username);
  23 | 
  24 |     await expect(this.password).toBeVisible();
  25 |     await this.password.fill(password);
  26 | 
  27 |     await this.loginButton.click();
  28 |   }
  29 | 
  30 |   async verifyLoginSuccessful() {
  31 |     await expect(this.shoppingCart).toBeVisible();
> 32 |     await expect(this.productSort).toBeVisible();
     |                                    ^ Error: expect(locator).toBeVisible() failed
  33 |     await expect(this.title).toBeVisible();
  34 |   }
  35 | }
  36 | 
  37 | module.exports = { LoginPage };
```