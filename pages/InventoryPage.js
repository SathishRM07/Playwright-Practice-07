import { expect } from "@playwright/test"
export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.productItems = page.locator(".inventory_item_name")
    this.productPrices = page.locator(".inventory_item_price")
    this.productSort = page.locator(".product_sort_container")
    this.addToCartBtn = page.locator('[id="add-to-cart"]')
    this.cartIconBtn = page.locator('[data-test="shopping-cart-link"]')
  }

  async printProducts() {
    const productsCount = await this.productItems.count()
    console.log("Overall Products Count :", productsCount)

    for (let i = 0; i < productsCount; i++) {
      const productsName = await this.productItems.nth(i).innerText()
      console.log(productsName)

      const productsPrice = await this.productPrices.nth(i).innerText()
      console.log(productsPrice)
    }
  }

  async sortProducts() {
    await this.productSort.selectOption({ label: "Price (low to high)" })
  }

  async verifyVisibility() {
    await expect(this.productSort).toBeVisible();
  }

  async productAddToCart(){

    const productsCount = await this.productItems.count()

    for(let i=0; i < await productsCount; i++){

    let prodName = await this.productItems.nth(i).innerText()

    if(prodName == "Sauce Labs Backpack" || prodName === "Sauce Labs Fleece Jacket"){

    await this.productItems.nth(i).click()
    await this.addToCartBtn.click()
    await this.page.goBack()
    await this.page.waitForTimeout(1000)
    await this.sortProducts()
        }
    }
}

async cartOption(){
    await this.cartIconBtn.click()
}

async verifyURL() {
  await expect(this.page).toHaveURL(/cart/)
}

}