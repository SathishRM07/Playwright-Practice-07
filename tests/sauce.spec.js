
import { test, expect } from '@playwright/test'


test('SauceDemo End to End Purchase Flow', async ({ page }) => {

  // 1. Open website
  await page.goto('https://www.saucedemo.com/')

  // 2. Login
  await page.locator('#user-name').fill('standard_user')
  await page.locator('#password').fill('secret_sauce')
  await page.locator('#login-button').click()

  await expect(page).toHaveURL(/inventory.html/)
  console.log('Login Successful')

  // 3. Print all product names and assert count
  const products = page.locator('.inventory_item_name')

  const productCount = await products.count()

  console.log('Total Products:', productCount)

  const productNames = await products.allTextContents()

  console.log('All Product Names:')

  for (const name of productNames) {
    console.log(name)
  }

  expect(productCount).toBe(6)

  // 4. Sort Price Low to High
  await page.locator('.product_sort_container')
    .selectOption('lohi')

  // 5. Select 3rd and 5th products
  const sortedProducts = page.locator('.inventory_item')

  const thirdProduct = sortedProducts.nth(2)
  const fifthProduct = sortedProducts.nth(4)

  const thirdName = await thirdProduct
    .locator('.inventory_item_name').innerText()

  const fifthName = await fifthProduct
    .locator('.inventory_item_name').innerText()

  console.log('3rd Product:', thirdName)
  console.log('5th Product:', fifthName)

  // Add selected products to cart
  await thirdProduct.locator('button').click()
  await fifthProduct.locator('button').click()

  // 6. Click cart icon and verify products
  await page.locator('.shopping_cart_link').click()

  const cartProducts = page.locator('.inventory_item_name')

  await expect(cartProducts).toHaveCount(2)

  await expect(cartProducts).toContainText([
    thirdName,
    fifthName
  ])

  console.log('Cart Assertion Passed')

  // 7. Checkout and fill input boxes
  await page.locator('#checkout').click()

  await page.locator('#first-name').fill('John')
  await page.locator('#last-name').fill('David')
  await page.locator('#postal-code').fill('600001')

  await page.locator('#continue').click()

  // Verify checkout overview
  await expect(page.locator('.cart_item')).toHaveCount(2)

  // 8. Finish order and verify message
  await page.locator('#finish').click()

  const successMessage = page.locator('.complete-header')

  await expect(successMessage)
    .toHaveText('Thank you for your order!')

  console.log('Order Successfully Completed')

  // 9. Save order confirmation page as PDF
  // SauceDemo does not provide a native PDF receipt.
  // This saves the confirmation page as a PDF instead.
  await page.pdf({
    path: 'order-confirmation.pdf',
    format: 'A4',
    printBackground: true
  })

  console.log('Order confirmation PDF saved')

  // 10. Logout
  await page.locator('#react-burger-menu-btn').click()

  await page.locator('#logout_sidebar_link').click()

  await expect(page).toHaveURL('https://www.saucedemo.com/')

  console.log('Logout Successful')

})