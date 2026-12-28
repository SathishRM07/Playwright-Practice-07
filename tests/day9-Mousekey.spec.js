

import { test, expect } from "@playwright/test"

test('Handling Hover', async ({ page }) => {

    //browser
    await page.goto('https://testautomationpractice.blogspot')

    //scroll
    await page.locator('[class="dropbtn"]').scrollIntoViewIfNeeded()
    await page.waitForTimeout(2000)

    //hover
    await page.locator('[class="dropbtn"]').hover()
    await page.waitForTimeout(2000)

    //select a option
    await page.locator('//a[text()="Laptops"]').click()
    await page.waitForTimeout(2000)

})

test('Handling Double Click', async ({ page }) => {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //scroll
    await page.locator('//button[text()="Copy Text"]').scrollIntoViewIfNeeded()
    await page.waitForTimeout(2000)

    //clear
    await page.locator('[id="field1"]').clear()
    await page.waitForTimeout(2000)

    //fill
    await page.locator('[id="field1"]').fill("Sathish")
    await page.waitForTimeout(2000)

    //Double click
    await page.locator('//button[text()="Copy Text"]').dblclick()
    await page.waitForTimeout(2000)

})


test('Handling Drag and Drop', async ({ page }) => {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //scroll
    await page.locator('[id="draggable"]').scrollIntoViewIfNeeded()

    //Source
    const source = page.locator('[id="draggable"]')

    //Target
    const target = page.locator('[id="droppable"]')

    //Approach - 1
    //await source.dragTo(target)

    //Approach - 2
    await page.dragAndDrop('[id="draggable"]', '[id="droppable"]')
    await page.waitForTimeout(2000)

})

test('Handling Slider using keyboard action', async ({ page }) => {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //scroll
    await page.locator('[id="amount"]').scrollIntoViewIfNeeded()
    await page.waitForTimeout(2000)

    //Bounding Box
    const leftBox = page.locator('.ui-slider-handle').nth(0)
    const rightBox = page.locator('.ui-slider-handle').nth(1)

    //focus
    await leftBox.focus()
    await page.waitForTimeout(2000)

    //keyboard
    for(let i=0; i<10; i++){
        await page.keyboard.press('ArrowRight')
    }

    //  await page.keyboard.press('Control+KeyC')   //copy
//  await page.keyboard.press('Control+V')    //paste

    await page.waitForTimeout(2000)

})












































