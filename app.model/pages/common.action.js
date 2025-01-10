//Base Page = Use for Common Functionality
const { expect } = require("@playwright/test");
const data = require('../data/test-data.json');
const ShipmentsPage = require('../pages/shipments.page.js');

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

    // Method to get next day
    async getFutureDate() {
        const today = new Date();
        const futureDate = new Date(today);
        futureDate.setDate(futureDate.getDate() + 1);

        let formattedDate = await this.formatDate(futureDate); //format date

        return formattedDate;
    }

    async getCurrentDate() {
        const today = new Date();

        let formattedDate = await this.formatDate(today); //format date

        return formattedDate;
    }

    //Method to format Date
    async formatDate(date) {
        var d = new Date(date),
            month = '' + (d.getMonth() + 1),
            day = '' + d.getDate(),
            year = d.getFullYear();

        if (month.length < 2)
            month = '0' + month;
        if (day.length < 2)
            day = '0' + day;

        let yyyymmdd = [year, month, day].join('-');
        return yyyymmdd;
    }

    // Method to verify the URL of the new tab
    async verifyNewTabURL(page2, expectedURLPart) {
        const newTabURL = await page2.url();
        console.log('New tab URL:', newTabURL);
        expect(newTabURL).toContain(expectedURLPart);
    }
    // Method to wait for a popup (new tab)
    async waitForPopup(timeout = 60000) {
        const page2Promise = this.page.waitForEvent('popup', { timeout });
        return page2Promise;
    }

    // Method to wait for a new tab (popup) and return the reference
    async getNewTabReference(pagePromise) {
        const newTab = await pagePromise;
        return newTab;
    }

    /**
     * Wait for a new tab to load and bring it to the front, then return the ShipmentsPage instance for the new tab.
     * @param {Page} page2 - The new page/tab that opened.
     * @param {number} timeout - Optional timeout for waiting for the new tab to load (default 60000ms).
     * @returns {Promise<ShipmentsPage>} The new instance of ShipmentsPage for the new tab.
     */
    async waitForNewTabAndCreateShipment(page2, timeout = 60000) {
        try {
            // Wait for the new tab to load
            await page2.waitForLoadState('domcontentloaded', { timeout });

            // Bring the new tab to the front
            await page2.bringToFront();

            // Create and return the new instance of ShipmentsPage for the new tab
            return new ShipmentsPage(page2);
        } catch (error) {
            console.error('Error waiting for new tab and creating shipment:', error);
            throw error; // Re-throw the error to be handled by the caller
        }
    }

    // Method to verify the success message is visible on the page
    async verifySuccessMessageTrackingLink(page, messageText = 'Successfully created a tracking link.') {
        const successMessage = await page.locator(`text="${messageText}"`);
        await successMessage.waitFor({ state: 'visible' }); // Wait for the success message to become visible
        expect(await successMessage.isVisible()).toBeTruthy(); // Verify that the success message is visible
    }




}

module.exports = CommonAction;  // Use `module.exports` for CommonJS  
