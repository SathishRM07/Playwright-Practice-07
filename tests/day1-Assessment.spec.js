
import { test, expect } from "@playwright/test";

test("Built-in Locators", async ({ page }) => {
     
    //BROWSER
    await page.goto("https://testautomationpractice.blogspot.com/");

    // getByRole()

    //await expect(page.getByRole("button", { name: "Simple Alert" })).click()

    //AltText

    await page.getByAltText('Wikipedia').isHidden()

    // getByText()

    await expect(page.getByText("Dynamic Button")).toBeVisible();

    //Placeholder

    await page.getByPlaceholder("Select an item").fill("autocomplete")

    //label

    await expect(page.getByLabel("Price range:")).toBeVisible

    //Tittle

    //await page.getByTitle("Tabs").toBeVisible()


});
