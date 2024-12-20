//Base Page = Use for Common Functionality
const { expect } = require("@playwright/test");
const data  = require('../data/test-data.json');

class CommonAction {
    constructor(page) {
        this.page = page;
        this.menuBarButton = page.getByRole('button', { name: 'view_list' });
    }

    // Method to navigate to App Portal
    async navigateToApp() {
        await this.page.goto(data.appURL);
        await this.page.waitForLoadState('domcontentloaded');
    }

    // Method to navigate to a specific URL
    async navigateToURL(value) {
        await this.page.goto(value);
        await this.page.waitForLoadState('domcontentloaded');
    }

    // Method to navigate to check page existence
    async checkPageExistence(value) {
        await this.page.waitForLoadState('domcontentloaded');
        await expect(this.page, value + ' page should be displayed').toHaveTitle(value);
    }

    // Method to navigate to check page existence
    async checkHeadingExistence(value) {
        await this.page.waitForTimeout(1000);
        await expect(this.page.getByRole('heading', { name: value, exact: true }), value + ' should be displayed').toBeVisible();
    }

    // Method to fix to check page existence
    async fixedMenuBar(value) {
        await this.menuBarButton.click();
    }

}

module.exports = CommonAction;  // Use `module.exports` for CommonJS  
