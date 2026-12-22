# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: PlaceOrder.spec.js >> Place an order
- Location: TestCases\PlaceOrder.spec.js:9:1

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByTestId('inventory-item')
Expected substring: "Sauce Labs Backpack"
Error: strict mode violation: getByTestId('inventory-item') resolved to 6 elements:
    1) <div class="inventory_item" data-test="inventory-item">…</div> aka getByTestId('inventory-item').first()
    2) <div class="inventory_item" data-test="inventory-item">…</div> aka getByTestId('inventory-item').nth(1)
    3) <div class="inventory_item" data-test="inventory-item">…</div> aka getByTestId('inventory-item').nth(2)
    4) <div class="inventory_item" data-test="inventory-item">…</div> aka getByTestId('inventory-item').nth(3)
    5) <div class="inventory_item" data-test="inventory-item">…</div> aka getByTestId('inventory-item').nth(4)
    6) <div class="inventory_item" data-test="inventory-item">…</div> aka getByTestId('inventory-item').nth(5)

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for getByTestId('inventory-item')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - banner [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e11]: Swag Labs
        - button "Cart, 1 items" [ref=e13]:
          - generic [ref=e14]: "1"
      - generic [ref=e16]: Your Cart
    - main [ref=e17]:
      - generic [ref=e18]:
        - generic [ref=e19]:
          - generic [ref=e20]: QTY
          - generic [ref=e21]: Description
          - generic [ref=e22]:
            - generic [ref=e23]: "1"
            - generic [ref=e24]:
              - button "View details for Sauce Labs Backpack" [ref=e25]:
                - generic [ref=e26]: Sauce Labs Backpack
              - generic [ref=e27]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
              - generic [ref=e28]:
                - generic [ref=e29]: $29.99
                - button "Remove" [ref=e30] [cursor=pointer]
        - generic [ref=e31]:
          - button "Continue Shopping" [ref=e32] [cursor=pointer]
          - button "Checkout" [ref=e33] [cursor=pointer]
  - contentinfo [ref=e34]:
    - list [ref=e35]:
      - listitem [ref=e36]:
        - link "X" [ref=e37]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e38]:
        - link "Facebook" [ref=e39]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e40]:
        - link "LinkedIn" [ref=e41]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e42]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | const { expect } = require('@playwright/test');
  2  | 
  3  | class CartPage {
  4  |   constructor(page) {
  5  |     this.page = page;
  6  | 
  7  |     this.checkoutButton = page.getByTestId('checkout');
  8  |     this.cartItems = page.getByTestId('inventory-item');
  9  |   }
  10 | 
  11 |   async verifyProductInCart(productName) {
> 12 |     await expect(this.cartItems).toContainText(productName);
     |                                  ^ Error: expect(locator).toContainText(expected) failed
  13 |   }
  14 | 
  15 |   async proceedToCheckout() {
  16 |     await this.checkoutButton.click();
  17 |   }
  18 | }
  19 | 
  20 | module.exports = { CartPage };
  21 | 
```