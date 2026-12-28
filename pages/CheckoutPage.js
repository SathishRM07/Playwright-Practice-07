
import { expect } from "@playwright/test"

export class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.checkoutBtn = page.locator('[name="checkout"]')
    this.fNameField = page.locator('[id="first-name"]')
    this.lNameField = page.locator('[id="last-name"]')
    this.postalField = page.locator('[id="postal-code"]')
    this.continueBtn = page.locator('[id="continue"]')
    this.finishBtn = page.locator('[name="finish"]')
  }

  async clickCheckout() {
    await this.checkoutBtn.click()
  }

  async verifyURL1() {
    await expect(this.page).toHaveURL(/checkout-step-one/)
  }

  async fillDetails(fName, lName, pin) {
  await this.fNameField.fill(fName)
  await this.lNameField.fill(lName)
  await this.postalField.fill(String(pin))
}

async clickContinue() {
  await this.continueBtn.click()
}

async verifyURL2() {
  await expect(this.page).toHaveURL(/checkout-step-two/)
}

async finishButton() {
    await this.finishBtn.click()
  }

  async takeScreenshot() {
    await this.page.screenshot({ path: "images/" + "saucedemo.png" })
  }

}


