


import {test, expect} from "@playwright/test"

test("Handling Login Page of SauceDemo", async function ({page}) {

//Browser
await page.goto("https://www.saucedemo.com/")

//Verify the Page tittle logo

await expect (page.locator('[class="login_logo"]')).toHaveText('Swag Labs')

//username & password

await page.locator('[id="user-name"]').fill('standard_user')
await page.locator('[name="password"]').fill('secret_sauce')

//Login button

await page.locator('.submit-button.btn_action').click()

//verify the dashboard

await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

//print products list

const productlist1 = await page.$$('//div//a//div')

for (const element of productlist1) {
    const txt = await element.textContent()
    console.log(txt)
    
}

console.log('-------***------')

const productlist2 = await page.locator('//div//a//div').allTextContents()

productlist2.forEach(function(v, i) {
    console.log(i+1, v)
    
});

})





















































