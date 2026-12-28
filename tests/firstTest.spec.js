 
 /**
  * TEST :
  * tests are executed in playwright environment that launches the browser and
  * provides a fresh page to each test
  * 
  * EXPECT
  * expect means we are expecting one thing actually that met the condition or not
  *  
  */

import { test, expect } from "@playwright/test"

test("verify the amazon title and url" , async function ({page}) {  //Fixture

    //browser
    await page.goto("https://www.amazon.in/")
    
    //title & url
    const a = await page.title()
    const b = await page.url()

    //print
    console.log("Page Title", a)
    console.log("Page URL", b)

    //expect

    await expect(page).toHaveTitle(" Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in")

    await expect(page).toHaveURL("https://www.amazon.in/")


})











