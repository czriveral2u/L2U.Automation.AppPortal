//My Profile Page = Page Object for My Profile Page
const { expect } = require("@playwright/test");


class ProfilePage {
    constructor(page) {
        this.page = page;
        //getByRole
        this.myProfileButton = page.getByRole('link', { name: 'MP My Profile' });
    }

    async navigateToMyProfile(value) {
        await this.page.locator('a').filter({ hasText: value }).click();
        await this.myProfileButton.click();
    }

}

module.exports = ProfilePage;  // Use `module.exports` for CommonJS  