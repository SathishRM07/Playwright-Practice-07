

import {test, expect} from "@playwright/test"

test("Handling Builtin Locators", async function ({page}) {

  //browser
  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

  //Alt
  await expect(page.getByAltText("company-branding")).toBeVisible

  //Placeholder
  await page.getByPlaceholder("Username").fill("Admin")
  await page.getByPlaceholder("Password").fill("admin123")

  //Login
  await page.getByRole("button", {name : "Login"}).click()

  //Label
  await expect(page.getByLabel("Sidepanel")).toBeHidden()

  //Text
  const username = await page.locator("[class=oxd-userdropdown-name]").textContent()

  console.log("Username is:" , username)

  await expect(page.getByText(username)).toBeVisible()

  //Tittle
  await page.getByTitle("Help").click()

});


//Test Id








