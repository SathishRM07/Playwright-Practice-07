

import { test, expect } from "@playwright/test"

test("Handling Simple Alert", async function ({page}) {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //scroll
    await page.locator('[id="alertBtn"]').scrollIntoViewIfNeeded()

    //Hard wait
    await page.waitForTimeout(2000)

    //Event Handle
    await page.on('dialog', async (a) => {
        expect(a.type()).toEqual('alert')
        expect(a.message()).toContain('I am an alert box!')
        await page.waitForTimeout(1500)
        await a.accept()
    })

    //click
    await page.locator('[id="alertBtn"]').click()

    //Hard wait
    await page.waitForTimeout(2000)

})

test("Handling Confirm Alert", async function ({page}) {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //scroll
    await page.locator('[id="confirmBtn"]').scrollIntoViewIfNeeded()

    //Hard wait
    await page.waitForTimeout(2000)

    //Event Handle
    await page.on('dialog', async (b) => {
        expect(b.type()).toEqual('confirm')
        expect(b.message()).toContain('Press a button!')
        await page.waitForTimeout(1500)
        await b.dismiss()
    })

    //click
    await page.locator('[id="confirmBtn"]').click()

    //click
    await page.locator('[id="confirmBtn"]').click()

    //click
    await page.locator('[id="confirmBtn"]').click()

    //Hard wait
    await page.waitForTimeout(2000)

})



test.only("Handling Prompt Alert", async function ({page}) {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //scroll
    await page.locator('[id="promptBtn"]').scrollIntoViewIfNeeded()

    //Hard wait
    await page.waitForTimeout(2000)

    //Event Handle
    await page.on('dialog', async (c) => {
        expect(c.type()).toEqual('prompt')
        expect(c.message()).toContain('Please enter your name:')
        expect(c.defaultValue()).toContain('Harry Potter')

        await page.waitForTimeout(1500)
        await c.accept('Sathish')
    })

    //click
    await page.locator('[id="promptBtn"]').click()

    //Assertion
    await expect(page.locator('#demo')).toContainText('Hello Sathish!')

    //Hard wait
    await page.waitForTimeout(2000)

})























