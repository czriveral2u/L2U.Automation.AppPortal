const { expect } = require("@playwright/test");

class TripPage {
    constructor(page) {
        this.page = page;
        //getByRole
        this.tripPageButton = page.getByRole('link', { name: 'commute Trips' });
        this.referenceNumberView = page.getByRole('link', { name: 'Reference Number keyboard_arrow_down' });
        this.sourceReferenceView = page.getByRole('link', { name: 'Source Reference keyboard_arrow_down' });
        this.sourceReferenceOption = page.getByRole('link', { name: 'Source Reference' });
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.selectStatus = page.getByRole('textbox', { name: 'Status' });
        this.assignButton = page.getByRole('button', { name: 'Assign' });
        //this.assignButton = page.locator('button[name="Assign"]').click(); // If this still throws an error, you may want to inspect the button more closely.

        //getByLocator
        this.tripStatusSelector = page.locator('ul:nth-child(2) > .md-list-item > .md-list-item-expand > .md-list-item-content > .trip-accordion-header > .completed-total > div:nth-child(2) > .trip-status-button > div > .status');
        this.tripAssigneeSelector = page.locator('ul:nth-child(9) > .md-list-item > .md-list-item-expand > .md-list-item-content > .trip-accordion-header > .completed-total > div:nth-child(2) > span:nth-child(10) > .md-icon');
        //getByText
        this.reassignButton = page.getByText('person', { exact: true }).nth(3);

        //getByID
        this.teamMemberField = page.getByTestId('member-carrier-id');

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

    async goToTripsPage() {
        await this.tripPageButton.click();
    }

    async changeTripStatus(value) {
        await this.page.getByText('Automation Stop Member').click();
        await this.tripStatusSelector.click();
        await this.selectStatus.click();
        await this.page.getByRole('button', { name: 'On Hold' }).click();
        await this.saveButton.click();
    }

    async reassignTrip(value) {
        await this.page.getByText('Automation Stop Member').click();
        await this.reassignButton.click();
        await this.teamMemberField.click();
        await this.page.getByText('Automation Team Member').first().click() //Select another member
        await this.assignButton.click();
    }

    async unassignTrip(value) {
        await this.page.getByText('Automation Stop Member').click();
        await this.tripAssigneeSelector.click();
        await this.teamMemberField.click();
        //await this.page.getByTestId('member-carrier-id').getByText('Unassigned').first().click();
        await this.page.getByRole('option', { name: 'Unassigned' }).first().click();
        await this.assignButton.click();
    }

}

module.exports = TripPage;  // Use `module.exports` for CommonJS
