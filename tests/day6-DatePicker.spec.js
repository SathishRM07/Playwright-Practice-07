

import { test, expect } from "@playwright/test"
import { getFutureDate } from "../utils/dates"

test("Handling Date Picker", async ({ page }) => {

    // Browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    // Scroll
    await page.locator('[id="datepicker"]').scrollIntoViewIfNeeded()

    // Hardwait
    await page.waitForTimeout(3000)

    // Date Fill
    await page.locator('[id="datepicker"]').fill(getFutureDate(4))

    // Hardwait
    await page.waitForTimeout(3000)

})


test.only("Handling Target Date", async ({ page }) => {

    //Browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //Scroll
    await page.locator('[id="datepicker"]').scrollIntoViewIfNeeded()

    //Click
    await page.locator('[id="datepicker"]').click()

    //Hardwait
    await page.waitForTimeout(3000)

    //Targets
    let date = "7"
    let month = "July"
    let year = "2030"

    while (true) {
        const cMonth = await page.locator('[class="ui-datepicker-month"]').textContent()
        const cYear = await page.locator('[class="ui-datepicker-year"]').innerText()

        if (month === cMonth && year === cYear) {
            break
        }

        await page.locator('//span[text()="Next"]').click()
        // await page.locator('//span[text()="Prev"]').click()
    }

    //Hardwait
    await page.waitForTimeout(3000)

    //Date
    await page.locator(`//a[@class="ui-state-default" and @data-date="${date}"]`).click()

    //Hardwait
    await page.waitForTimeout(3000)

})









































































