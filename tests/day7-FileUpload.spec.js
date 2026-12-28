

import { test, expect } from "@playwright/test"

test("Handling File Upload", async ({ page }) => {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //scroll
    await page.locator('text=Upload Files').scrollIntoViewIfNeeded()

    //wait
    await page.waitForTimeout(3000)

    //Single file upload
    await page.locator('[id="singleFileInput"]')
        .setInputFiles('C:/Users/Lokesk/Downloads/image.jpeg')

    //wait
    await page.waitForTimeout(3000)

    //Multiple file upload
await page.locator('[id="multipleFilesInput"]')
    .setInputFiles([
        "C:/Users/Lokesk/Downloads/Assessment01.js.pdf",
        "C:/Users/Lokesk/Downloads/Assessment02.js.pdf"
    ])

//wait
await page.waitForTimeout(3000)

})

//Download

test.only("Handling Download A File", async ({ page }) => {
    await page.goto('https://demoqa.com/upload-download')

    await page.waitForTimeout(3000)

    const [downloadFile] = await Promise.all([
        page.waitForEvent('download'),
        page.locator('[id="downloadButton"]').click()
    ])

    const fileName = await downloadFile.suggestedFilename()
    console.log(fileName)

    expect(fileName).toContain('.jpeg')

    await downloadFile.saveAs('C:/Users/Lokesk/Downloads/' + fileName)

    await page.waitForTimeout(3000)
})













































