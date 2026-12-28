// custom fixtures
import { test as base, expect } from "@playwright/test"
import { LoginPage } from "../pages/loginpage"
import { InventoryPage } from "../pages/InventoryPage"
import { CheckoutPage } from "../pages/CheckoutPage"



export const test = base.extend({
  login: async ({ page }, use) => {
    await use(new LoginPage(page))
  },

  inventory: async ({ page }, use) => {
    await use(new InventoryPage(page))
  },
    checkout : async ({page} , use) => {
    await use(new CheckoutPage(page))
  },

})

export { expect }