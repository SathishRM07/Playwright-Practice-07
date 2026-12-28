

import { test, expect } from "@playwright/test"

test("Handling Frames", async ({page}) => {

    //browser
    await page.goto('https://ui.vision/demo/webtest/frames/')

    //Count of Frames
    console.log(page.frames().length)

    //Frame Handler Approach - 1
    await page.frameLocator('[src="frame_1.html"]').locator('[name="mytext1"]').fill('Playwright')

    //Hard Wait
    await page.waitForTimeout(1000)

    //Inner Frame Approach - 2
    const frame3  = await page.frameLocator('[src="frame_3.html"]').frameLocator('iframe')

    await frame3.locator('[class="AB7Lab Id5V1"]').nth(1).click()

    //Hard Wait
    await page.waitForTimeout(3000)

    await frame3.locator('[class="uHMk6b fsHoPb"]').last().click()

    //Hard Wait
    await page.waitForTimeout(3000)







})











































































