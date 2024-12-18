//Login Page = Page Object for Login Page
const { expect } = require("@playwright/test");


class LoginPage {
    constructor(page) {
        this.page = page;
        //locator
        this.emailInput = page.locator('input[placeholder="Email"]');
        this.passwordInput = page.locator('input[placeholder="Password"]');
        this.forgotPasswordLink = page.locator('text=Forgot Password? Log In');
         //getByRole
         this.loginButton = page.getByRole('button', { name: 'Log In' });
    }

    // Method to fill in email and password
    async login(email, password) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    // Method to navigate to Forgot Password
    async navigateToForgotPassword() {
        await this.forgotPasswordLink.click();
    }
}

module.exports = LoginPage;  // Use `module.exports` for CommonJS  