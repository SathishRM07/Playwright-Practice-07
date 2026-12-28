
import { expect } from "@playwright/test"

export class LoginPage {

    constructor(page) {
        this.page = page

        this.usernameField = page.locator('[id="user-name"]')
        this.passwordField = page.locator('[id="password"]')
        this.loginButton = page.locator('[id="login-button"]')
        this.errorMsg = page.locator('[data-test="error"]')
    }

    async navigate() { 
        await this.page.goto(process.env.UI_BASEURL)
    }

    async enterUsername(user) { 
        await this.usernameField.fill(user)
    }

    async enterPassword(pass) { 
        await this.passwordField.fill(pass)
    }

    async clickLoginBtn() { 
        await this.loginButton.click()
    }

    async loginUser(user, pass) {
    await this.enterUsername(user)
    await this.enterPassword(pass)
    await this.clickLoginBtn()
}

async verifyURL(){
    await expect(this.page).toHaveURL(/inventory/)
}

async verifyError(){
    const errorText = await this.errorMsg.textContent()
    console.log(errorText)

    await expect(this.errorMsg).toHaveText(errorText)
}

}