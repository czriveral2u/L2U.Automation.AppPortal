const { expect } = require("@playwright/test");
const data = require('../data/test-data.json');
const fs = require('fs');

class CommonAction {
    constructor(page) {
        this.page = page;
        this.menuBarButton = page.getByRole('button', { name: 'view_list' });
        this.closeButton = page.getByRole('button', { name: 'close' });
        this.downloadButton = page.locator('xpath=//*[@class=\"elementor-button-text\"]');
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

    // Method to check page existence by title
    async checkPageExistence(value) {
        await this.page.waitForLoadState('domcontentloaded');
        await expect(this.page, value + ' page should be displayed').toHaveTitle(value);
    }

    // Method to check if a heading exists
    async checkHeadingExistence(value) {
        await this.page.waitForTimeout(1000);
        await expect(this.page.getByRole('heading', { name: value, exact: true }), value + ' should be displayed').toBeVisible();
    }

    // Method to check row value
    async checkRowValue(value) {
        await expect(this.page.getByRole('rowgroup'), value + ' should be displayed').toContainText(value);
    }

    // Method to check row value is hidden
    async checkRowValueNotVisible(value) {
        await expect(this.page.getByRole('rowgroup'), value + ' should not be displayed').toBeHidden(value);
    }

    // Method to check body value
    async checkBodyValue(value) {
        await expect(this.page.locator('body'), value + ' should be displayed').toContainText(value);
    }

    async checkTextVisible(value) {
        await expect(this.page.getByText(value), value + ' should be displayed').toBeVisible();
    }

    async checkTextNotVisible(value) {
        await expect(this.page.getByText(value), value + ' should not be displayed').toBeHidden();
    }

    // Method to interact with fixed menu bar
    async fixedMenuBar() {
        await this.menuBarButton.click();
    }

    // Method to get the past day's date in YYYY-MM-DD format
    async getPastDate() {
        const today = new Date();
        const pastDate = new Date(today);
        pastDate.setDate(pastDate.getDate() - 1);

        let formattedDate = await this.formatDate(pastDate); // Format the future date
        return formattedDate;
    }

    // Method to get the next day's date in YYYY-MM-DD format
    async getFutureDate() {
        const today = new Date();
        const futureDate = new Date(today);
        futureDate.setDate(futureDate.getDate() + 1);

        let formattedDate = await this.formatDate(futureDate); // Format the future date
        return formattedDate;
    }

    // Method to get today's date in YYYY-MM-DD format
    async getCurrentDate() {
        const today = new Date();
        let formattedDate = await this.formatDate(today); // Format today's date
        return formattedDate;
    }

    // Method to format a given date to YYYY-MM-DD format
    async formatDate(date) {
        var d = new Date(date),
            month = '' + (d.getMonth() + 1),
            day = '' + d.getDate(),
            year = d.getFullYear();

        if (month.length < 2) month = '0' + month;
        if (day.length < 2) day = '0' + day;

        return [year, month, day].join('-');
    }

    // Method to verify the URL of the new tab
    async verifyNewTabURL(page, expectedURLPart) {
        const newTabURL = await page.url();
        console.log('New tab URL:', newTabURL);
        expect(newTabURL).toContain(expectedURLPart);
    }

    // Method to wait for a popup (new tab)
    async waitForPopup(timeout = 60000) {
        const pagePromise = this.page.waitForEvent('popup', { timeout });
        return pagePromise;
    }

      // Method to wait for a popup (new tab)
      async waitForPopupAnother(page, timeout = 60000) {
        const pagePromise = page.waitForEvent('popup', { timeout });
        return pagePromise;
    }

    // Method to get the new tab reference after waiting for a popup
    async getNewTabReference(pagePromise) {
        const newTab = await pagePromise;
        return newTab;
    }

    /**
     *Method to wait for a new tab to load, bring it to the front, and return the page instance.
     * @param {Page} page - The new page/tab that opened.
     * @param {number} timeout - Optional timeout for waiting for the new tab to load (default 60000ms).
     * @returns {Promise<Page>} The page instance of the new tab.
     */
    async waitForNewTabAndBringToFront(page, timeout = 120000) {
        await page.waitForLoadState('domcontentloaded', { timeout });
        await page.bringToFront();
        return page;
    }

    /**
     * Method to wait for a new tab to load, bring it to the front, and create an instance of the specified page class.
     * @param {Page} page - The new page/tab that opened.
     * @param {Class} PageClass - The page class to instantiate (e.g., ShipmentsPage, StopPage).
     * @param {number} timeout - Optional timeout for waiting for the new tab to load (default 60000ms).
     * @returns {Promise<Object>} A new instance of the specified page class.
     */
    async waitForNewTabAndCreatePage(page, PageClass, timeout = 100000) {
        const newPage = await this.waitForNewTabAndBringToFront(page, timeout);
        return new PageClass(newPage);
    }

    // Method to verify if the success message is visible on the page
    async verifySuccessMessageTrackingLink(page, messageText = 'Successfully created a tracking link.') {
        const successMessage = await page.locator(`text="${messageText}"`);
        await successMessage.waitFor({ state: 'visible' }); // Wait for the success message to become visible
        expect(await successMessage.isVisible()).toBeTruthy(); // Verify that the success message is visible
    }

    async verifySuccessMessage(messageText) {
        const successMessage = await this.page.getByText(messageText);
        await successMessage.waitFor({ state: 'visible' }); // Wait for the success message to become visible
        expect(await successMessage.isVisible()).toBeTruthy(); // Verify that the success message is visible
        await this.page.waitForTimeout(2000);
    }

    async switchBackTab(page) {
        if (await this.closeButton.isVisible()) {
            await this.page.waitForTimeout(1000);
            await this.closeButton.click();
        }
        await page.bringToFront();
    }

    async reloadPage() {
        await this.page.reload({waitUntil:'load'});
    }

    async fileExists(filePath) {
        expect(fs.existsSync(filePath)).toBeTruthy();
    }

    // Method to delete a file
    async deleteFile(filePath) {
        fs.unlinkSync(filePath);
    }

    async getRandomEmail() {
        return Math.random().toString(36).substring(2,10) + '@gmail.com';
    }

    async downloadPDF(value) {       
        const downloadPromise = this.page.waitForEvent('download');
        await this.downloadButton.click(); // Click export button
        const download = await downloadPromise;
        await download.saveAs(value);
    }
    
}

module.exports = CommonAction;  // Use `module.exports` for CommonJS
