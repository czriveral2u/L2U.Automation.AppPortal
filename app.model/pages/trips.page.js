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
        this.RScreateButton = page.getByRole('button', { name: 'Create' });
        this.confirmButton = page.getByRole('button', { name: 'Confirm' });
        this.bulkExportButton = page.getByRole('button', { name: 'get_app' });
        //getByID
        this.teamMemberField = page.getByTestId('member-carrier-id');
        //getByLocator
        this.tripStatusButton = page.locator('[data-testid^="trip-status-btn"]').filter({ hasText: 'Pending' });
        this.reassignButton = page.locator('[data-testid^="reassign-trip"]').getByText('person');
        this.downloadLabelButton = page.locator('[data-testid^="generate-label-trip"]').getByText('barcode_reader');
        this.viewMapButton = page.locator('[data-testid^="view-map-trip"]');
        //getByText
        this.createRunSchedButton = page.getByText('more_time');
        this.lockTripButton = page.getByText('lock_open');
        this.unlockTripButton = page.getByText('lock');
        this.singleExportButton = page.getByText('arrow_circle_down');

        //getByLabel
        this.RSnameField = page.getByLabel('Name');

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
    async selectTrip(value) {
        await this.page.getByText(value).first().click();
    }
    async changeTripStatus(value) {
        await this.tripStatusButton.first().click();
        await this.changeStatus.click();
        await this.page.getByRole('button', { name: value }).click();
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
        await this.downloadLabelButton.first().click();
    }

    async createRunSched(rs) {
        await this.createRunSchedButton.first().click();
        await this.RSnameField.fill(rs);
        await this.RScreateButton.click();
    }

    async lockTrip() {
        await this.lockTripButton.first().click();
        await this.confirmButton.click();
    }

    async unlockTrip() {
        await this.page.waitForTimeout(5000);
        await this.unlockTripButton.first().click();
        await this.confirmButton.click();
    }

    async singleTripExport(value) {
        const downloadPromise = this.page.waitForEvent('download');
        await this.singleExportButton.first().click();
        const download = await downloadPromise;
        await download.saveAs(value);
    }

    async bulkTripExport(value) {
        const downloadPromise = this.page.waitForEvent('download');
        await this.bulkExportButton.click();
        const download = await downloadPromise;
        await download.saveAs(value);
    }

    async viewStopsInMap() {
        await this.viewMapButton.first().click();
    }


}
module.exports = TripPage;  // Use `module.exports` for CommonJS