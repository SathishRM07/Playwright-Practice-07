

import { test, expect } from '@playwright/test'

test('Handling demoblaze', async ({ page }) => {

    // 1. Launch browser
    await page.goto('https://www.demoblaze.com/')

    // 2. Login
    await page.locator('#login2').click()

    await page.locator('#loginusername').fill('Raviteja18')
    await page.locator('#loginpassword').fill('Trend@123')

    await page.getByRole('button', { name: 'Log in' }).click()

    await expect(page.locator('#logout2')).toBeVisible()

    // 3. Select product
    await page.getByRole('link', { name: 'Sony xperia z5' }).click()

    await expect(page.locator('.name')).toContainText('Sony xperia z5')

    // 4. Add to cart
    page.once('dialog', async dialog => {
        await dialog.accept()})

    await page.getByRole('link', { name: 'Add to cart' }).click()

    // 5. Navigate to cart
    await page.locator('#cartur').click()

    await expect(page.locator('#tbodyid')).toContainText('Sony xperia z5')

    // 6. Verify cart URL
    await expect(page).toHaveURL(/cart\.html/)

    // 7. Place order
    await page.getByRole('button', { name: 'Place Order' }).click()

    // 8. Fill order details
    await page.locator('#name').fill('Test User')
    await page.locator('#country').fill('India')
    await page.locator('#city').fill('Chennai')
    await page.locator('#card').fill('1234567890123456')
    await page.locator('#month').fill('November')
    await page.locator('#year').fill('2026')

    // 9. Purchase
    await page.getByRole('button', { name: 'Purchase' }).click()

    // 10. Purchase confirmation
    await expect(page.locator('.sweet-alert')).toBeVisible({ timeout: 15000 })

    await expect(page.locator('.sweet-alert h2')).toContainText('Thank you for your purchase!')

    // 11. Close confirmation
    await page.getByRole('button', { name: 'OK' }).click()

    // 12. Logout


await expect(page.locator('#logout2')).toBeVisible({ timeout:5000 })

await page.locator('#logout2').click()

await expect(page.locator('#login2')).toBeVisible({ timeout:5000 })
    
})