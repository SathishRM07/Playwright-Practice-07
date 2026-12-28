

import { test, expect } from "@playwright/test"

test("Handling Pagination Table", async ({ page }) => {

    //Browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //Scroll
    await page.locator('[id="productTable"]').scrollIntoViewIfNeeded()

    //Wait
    await page.waitForTimeout(2000)

    //Get the count Rows & Columns
    const columns = page.locator('[id="productTable"] thead tr th')
    console.log(await columns.count()) //4

    const rows = page.locator('[id="productTable"] tbody tr')
    console.log(await rows.count())  //5

    //1 Select a product
    const selectedProd = await rows.filter({
        has: page.locator('td'), hasText: "Tablet"
    })
    await selectedProd.locator('input').click()

    //Wait
    await page.waitForTimeout(2000)

    //2 Select multiple products
async function multiProd(prodname) {
    const selectedProd = await rows.filter({
        has: page.locator('td'), hasText: prodname
    })
    await selectedProd.locator('input').click()
}

await multiProd("Smartphone")
await multiProd("Wireless Earbuds")

//Wait
await page.waitForTimeout(2000)

// Print the 1st page datas
for (let i = 0; i < await rows.count(); i++) {

const tds = await rows.nth(i).locator('td')

for (let j = 0; j < await tds.count(); j++) {

const txt = await tds.nth(j).textContent()
console.log(txt) 

}
}


console.log("----- ALL PAGES -----")

// Get text all pages
const pagesCount = page.locator('[id="pagination"]>li>a')

for (let k = 0; k < await pagesCount.count(); k++) {

    if (k > 0) {
        await pagesCount.nth(k).click()
    }

    const datas = await page.$$('//table[@id="productTable"]//tbody//tr//td')

    for (const element of datas) {
        const txt = await element.textContent()
        console.log(txt)
    }
}

})




























































