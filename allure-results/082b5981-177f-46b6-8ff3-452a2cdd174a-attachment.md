# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: day4-DropDown.spec.js >> Handling Dynamic DropDown
- Location: tests\day4-DropDown.spec.js:65:6

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.waitFor: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('[id="twotabsearchtextbox"]') to be visible
    - waiting for "https://www.amazon.in/" navigation to finish...
    - navigated to "https://www.amazon.in/"

```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - generic [ref=f1e3]:
    - heading "Click the button below to continue shopping" [level=4] [ref=f1e9]
    - button "Continue shopping" [ref=f1e18] [cursor=pointer]
  - generic [ref=f1e21]:
    - link "Conditions of Use & Sale" [ref=f1e22] [cursor=pointer]:
      - /url: gp/help/customer/display.html/ref=footer_cou?ie=UTF8&nodeId=200545940
    - link "Privacy Notice" [ref=f1e23] [cursor=pointer]:
      - /url: gp/help/customer/display.html/ref=footer_privacy?ie=UTF8&nodeId=200534380
  - generic [ref=f1e24]: © 1996-2025, Amazon.com, Inc. or its affiliates
```

# Test source

```ts
  1   | 
  2   | 
  3   | import {test , expect } from '@playwright/test'
  4   | 
  5   | test ("Handling Single DropDown" , async function ({page}) {
  6   | 
  7   |     //browser
  8   |     await page.goto('https://testautomationpractice.blogspot.com/')
  9   | 
  10  |     //DropDown
  11  |     const dropDown = page.locator('[id="country"]')
  12  | 
  13  |     //scroll
  14  |     await dropDown.scrollIntoViewIfNeeded()
  15  |     await page.waitForTimeout(2000)
  16  | 
  17  |     //1 Visible Text
  18  |     await dropDown.selectOption('India')
  19  |     await page.waitForTimeout(2000)
  20  | 
  21  |     //2 Label
  22  |     await dropDown.selectOption({label : "China"})
  23  |     await page.waitForTimeout(2000)
  24  | 
  25  |     //3 Value
  26  |     await dropDown.selectOption({value : 'france'})
  27  |     await page.waitForTimeout(2000)
  28  | 
  29  |     //4 Index
  30  |     await dropDown.selectOption({index : 2})
  31  |     await page.waitForTimeout(2000)
  32  | 
  33  |     //Assertion- expect(10).
  34  |     //expect( page.locator('[id="country"] option')).toHaveCount(10)
  35  | 
  36  |     })
  37  | 
  38  | 
  39  | 
  40  |     test ("Handling Multiple DropDown", async ({ page }) => {
  41  | 
  42  |     // Browser
  43  |     await page.goto('https://testautomationpractice.blogspot.com/')
  44  | 
  45  |     // Scroll
  46  |     await page.locator('text=Colors:').scrollIntoViewIfNeeded()
  47  | 
  48  |     // Select Multiple Options
  49  |     await page.locator('[id="colors"]').selectOption(["Red", "Green", "Yellow", "Red", "Green"])
  50  |     await page.waitForTimeout(5000)
  51  | 
  52  |     // Unselect
  53  |     await page.locator('[id="colors"]').selectOption([])
  54  |     await page.waitForTimeout(5000)
  55  | 
  56  |     // Select Duplicates
  57  |     await page.locator('[id="colors"]')
  58  |     .selectOption([{ label: "Red" },{ value: "green" },{ label: "Yellow" },{ index: 4 },{ index: 6 }])
  59  |     await page.waitForTimeout(5000)
  60  | 
  61  | })
  62  | 
  63  | 
  64  | 
  65  | test.only("Handling Dynamic DropDown", async ({ page }) => {
  66  | 
  67  |     //Browser
  68  |     await page.goto('https://www.amazon.in/')
  69  | 
  70  |     //Condition Based wait
> 71  |     await page.locator('[id="twotabsearchtextbox"]').waitFor({ state: 'visible' })
      |                                                      ^ Error: locator.waitFor: Test timeout of 30000ms exceeded.
  72  | 
  73  |     //Fill
  74  |     await page.locator('[id="twotabsearchtextbox"]').fill('mobile')
  75  | 
  76  |     await page.waitForTimeout(5000)
  77  | 
  78  |     //DropDown
  79  |     const productList = await page.$$('//div[contains(@aria-label , "mobile")]')
  80  | 
  81  |     for (const element of productList) {
  82  |         const txt = await element.textContent()
  83  | 
  84  |         if (txt.includes('under 30000')) {
  85  |             await element.click()
  86  |             break
  87  |         }
  88  |     }
  89  | 
  90  | })
  91  | 
  92  | 
  93  | 
  94  | 
  95  | 
  96  | 
  97  | 
  98  | 
  99  | 
  100 | 
  101 | 
  102 | 
  103 | 
  104 | 
  105 | 
  106 | 
  107 | 
  108 | 
  109 | 
  110 | 
  111 | 
  112 | 
  113 | 
  114 | 
  115 | 
  116 | 
  117 | 
  118 | 
  119 | 
  120 | 
  121 | 
  122 | 
  123 | 
  124 | 
  125 | 
  126 | 
  127 | 
  128 | 
  129 | 
  130 | 
  131 | 
  132 | 
  133 | 
  134 | 
  135 | 
  136 | 
  137 | 
```