import { test, expect } from "../../utils/fixtures"

import { userdata } from "../../test-data/user.json"


test("Verify E2E for SauceDemo", async ({ page, login, inventory, checkout }) => {
  await login.navigate()
  await login.loginUser(process.env.STD_USERNAME, process.env.STD_PASSWORD)

  await login.verifyURL()

  await inventory.printProducts()

  
  await inventory.sortProducts()
  await inventory.verifyVisibility()
  await inventory.productAddToCart()
  await inventory.cartOption()
  await inventory.verifyURL()

await checkout.clickCheckout()
await checkout.verifyURL1()
await checkout.fillDetails(userdata.firstName , userdata.lastName, userdata.postalPin);
await checkout.clickContinue()
await checkout.verifyURL2()
await checkout.finishButton()
await checkout.takeScreenshot()
})