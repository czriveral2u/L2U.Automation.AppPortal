//Trip Page = Page Object for Trip Page
const { expect } = require("@playwright/test");


class TripPage {
    constructor(page) {
        this.page = page;
        //getByRole
        this.tripPageButton = page.getByRole('link', { name: 'commute Trips' });
        this.referenceNumberView = page.getByRole('link', { name: 'Reference Number keyboard_arrow_down' });
        this.sourceReferenceView = page.getByRole('link', { name: 'Source Reference keyboard_arrow_down' });
        this.sourceReferenceOption = page.getByRole('link', { name: 'Source Reference' });
    }

    async checkStopsInTrip(value) {
        await this.tripPageButton.click();
        await this.page.getByText(value).click();
    }

    async selectSourceReferenceView() {
        await this.referenceNumberView.click();
        await this.sourceReferenceOption.click();
        await this.sourceReferenceView.click();
    }

    async openStopDetails(value) {
        const page1Promise = this.page.waitForEvent('popup');
        await this.page.getByRole('link', { name: value }).click();
        const page1 = await page1Promise;
        await page1.waitForLoadState('domcontentloaded');
    }

}

module.exports = TripPage;  // Use `module.exports` for CommonJS  