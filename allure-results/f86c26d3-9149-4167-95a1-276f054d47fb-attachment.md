# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\saucedemo.spec.js >> Verify E2E for SauceDemo
- Location: tests\ui\saucedemo.spec.js:5:1

# Error details

```
TypeError: loginPage.login is not a function
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - main [ref=e5]:
    - form "Login" [ref=e9]:
      - textbox "Username" [ref=e11]
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | 
  2  | 
  3  | import { test, expect } from "../../utils/fixtures";
  4  | 
  5  | test("Verify E2E for SauceDemo", async ({ page, loginPage, inventoryPage }) => {
  6  |   await page.goto("https://www.saucedemo.com/")
  7  | 
  8  |   // LoginPage methods (replace with your actual method names)
> 9  |   await loginPage.login("standard_user", "secret_sauce")
     |                   ^ TypeError: loginPage.login is not a function
  10 | 
  11 |   // InventoryPage assertions & actions (replace with your actual method names)
  12 |   await expect(page).toHaveURL(/inventory\.html/)
  13 |   await inventoryPage.addProductToCart("Sauce Labs Backpack")
  14 |   await inventoryPage.goToCart()
  15 | 
  16 |   await inventory.printProducts()
  17 |   await inventory.sortProducts()
  18 | 
  19 |   await inventory.waitForTimeout(2000)
  20 | 
  21 |   
  22 | })
  23 | 
  24 | 
  25 | 
  26 | 
  27 | 
  28 | 
  29 | 
```