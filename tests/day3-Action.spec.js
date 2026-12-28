

import {test, expect } from '@playwright/test'

test("Handling Input filed, Radio box" , async function ({page}) {

//browser
await page.goto('https://testautomationpractice.blogspot.com/')

//fill
await page.locator('[id="name"]').fill('Sathish')

//Assertion
//await expect(page.locator('[id="name"]')).toHaveText('Sathish')

//presSequential
//await page.locator('[id="email"]').pressSequentially('sathishrathanam0706@gmail.com')

//radio button
await page.locator('[id="male"]').check()

//assertion
await expect(page.locator('[id="male"]')).toBeChecked()



    
})


test("Handling check box" , async function ({page}) {

//browser
await page.goto('https://testautomationpractice.blogspot.com/')

//select a  checkboxes
await page.locator('[id="sunday"]').check()

//assertion
await expect(page.locator('[id="sunday"]')).toBeChecked()

//Multiple checkboxes
const multicheck = [
    page.locator('[id="tuesday"]') , page.locator('[id="thursday"]') , 
    page.locator('[id="saturday"]')

]
//select multiple checkboxes

for (const element of multicheck) {
    await element.check()
    await expect(element).toBeChecked()
    await page.waitForTimeout(1000)             //Hard wait


    //Un select multiple checkboxes

    for (const element of multicheck) {
        await element.uncheck()
        await expect(element).not.toBeChecked()
        await page.waitForTimeout(1000) 
        
    }


    
}




})

































