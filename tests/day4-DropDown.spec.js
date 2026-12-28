

import {test , expect } from '@playwright/test'

test ("Handling Single DropDown" , async function ({page}) {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //DropDown
    const dropDown = page.locator('[id="country"]')

    //scroll
    await dropDown.scrollIntoViewIfNeeded()
    await page.waitForTimeout(2000)

    //1 Visible Text
    await dropDown.selectOption('India')
    await page.waitForTimeout(2000)

    //2 Label
    await dropDown.selectOption({label : "China"})
    await page.waitForTimeout(2000)

    //3 Value
    await dropDown.selectOption({value : 'france'})
    await page.waitForTimeout(2000)

    //4 Index
    await dropDown.selectOption({index : 2})
    await page.waitForTimeout(2000)

    //Assertion- expect(10).
    //expect( page.locator('[id="country"] option')).toHaveCount(10)

    })



    test ("Handling Multiple DropDown", async ({ page }) => {

    // Browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    // Scroll
    await page.locator('text=Colors:').scrollIntoViewIfNeeded()

    // Select Multiple Options
    await page.locator('[id="colors"]').selectOption(["Red", "Green", "Yellow", "Red", "Green"])
    await page.waitForTimeout(5000)

    // Unselect
    await page.locator('[id="colors"]').selectOption([])
    await page.waitForTimeout(5000)

    // Select Duplicates
    await page.locator('[id="colors"]')
    .selectOption([{ label: "Red" },{ value: "green" },{ label: "Yellow" },{ index: 4 },{ index: 6 }])
    await page.waitForTimeout(5000)

})



test.only("Handling Dynamic DropDown", async ({ page }) => {

    //Browser
    await page.goto('https://www.amazon.in/')

    //Condition Based wait
    await page.locator('[id="twotabsearchtextbox"]').waitFor({ state: 'visible' })

    //Fill
    await page.locator('[id="twotabsearchtextbox"]').fill('mobile')

    await page.waitForTimeout(5000)

    //DropDown
    const productList = await page.$$('//div[contains(@aria-label , "mobile")]')

    for (const element of productList) {
        const txt = await element.textContent()

        if (txt.includes('under 30000')) {
            await element.click()
            break
        }
    }

})














































