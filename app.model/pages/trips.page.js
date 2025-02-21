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
        this.changeStatus = page.getByRole('textbox', { name: 'Status' });
        this.assignButton = page.getByRole('button', { name: 'Assign' });
        //getByID
        this.teamMemberField = page.getByTestId('member-carrier-id');
        //getByLocator
        this.tripStatusButton = page.locator('[data-testid^="trip-status-btn"]').filter({ hasText: 'Pending' }).first();
        this.reassignButton = page.locator('[data-testid^="reassign-trip"]').getByText('person');
        this.downloadLabelButton = page.locator('[data-testid^="generate-label-trip"]').getByText('barcode_reader');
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
    async selectTrip() {
        await this.page.getByText('Automation Stop Member').first().click();
    }
    async changeTripStatus(value) {
        await this.tripStatusButton.click();
        await this.changeStatus.click();
        await this.page.getByRole('button', { name: 'On Hold' }).click();
        await this.saveButton.click();
    }
    async reassignTrip(value) {
        await this.reassignButton.first().click();
        await this.teamMemberField.click();
        await this.page.waitForTimeout(500);
        await this.teamMemberField.click();
        await this.page.getByRole('option', { name: value }).first().click();
        await this.page.waitForTimeout(500);
        await this.assignButton.click();
        await this.page.waitForTimeout(2000);
    }

    async downloadLabel() {
        await this.downloadLabelButton.click();
    }
}
module.exports = TripPage;  // Use `module.exports` for CommonJS