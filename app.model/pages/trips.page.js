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
        this.updateButton = page.getByRole('button', { name: 'Update' });
        this.removeStopButton = page.getByRole('button', { name: 'Remove stop from trip' });
        this.reassignStopDriverButton = page.getByRole('button', { name: 'person_pin' })
        this.updateStopStatusButton = page.getByRole('cell', { name: 'Pending Pending Enroute' });

        //getByID
        this.tripCustomer = page.getByTestId('customer').nth(1);
        this.tripServicePackage = page.getByTestId('service-package');
        this.teamMemberField = page.getByTestId('member-carrier-id');
        this.tripDateFilter = page.getByTestId('trip-date');

        //getByLocator
        this.tripStatusButton = page.locator('[data-testid^="trip-status-btn"]').filter({ hasText: 'Pending' });
        this.reassignButton = page.locator('[data-testid^="reassign-trip"]').getByText('person');
        this.downloadLabelButton = page.locator('[data-testid^="generate-label-trip"]').getByText('barcode_reader');
        this.editTripButton = page.locator('[data-testid^="edit-trip"]').getByText('edit');
        this.etaRows = page.locator("[data-testid^='stop-eta']"); // All ETA rows
        this.refreshListButton = page.locator("[data-testid^='refresh-trip']").getByText('refresh');

        //getByText
        this.createRunSchedButton = page.getByText('more_time');
        this.lockTripButton = page.getByText('lock_open');
        this.unlockTripButton = page.getByText('lock');
        this.singleExportButton = page.getByText('arrow_circle_down');
        this.startTime = this.page.locator('[data-testid^="Start Time"]')
        //.filter({ hasText: '8:00 AM Loading...' });
        this.endTime = this.page.locator('[data-testid^="End Time"]')
        //.filter({ hasText: 'Loading...' });

        //getByLabel
        this.RSnameField = page.getByLabel('Name');
        this.tripStartAddress = page.getByLabel('Start Address');
        this.tripEndAddress = page.getByLabel('End Address');
        this.tripDate = page.getByLabel('Trip Date');

    }
    async checkStopsInTrip(value) {
        await this.tripPageButton.click();
        await this.page.getByText(value).click();
    }

    async selectSourceReferenceView() {
        try {
            await this.referenceNumberView.waitFor({ state: 'visible', timeout: 30000 });
            await this.referenceNumberView.click();
            await this.sourceReferenceOption.waitFor({ state: 'visible', timeout: 10000 });
            await this.sourceReferenceOption.click();
            await this.sourceReferenceView.waitFor({ state: 'visible', timeout: 10000 });
            await this.sourceReferenceView.click();
        } catch (error) {
            console.error('Failed to select source reference view:', error);
            throw error;
        }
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
        await this.page.getByText(value).click();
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

    async editTrip(start, end, value, value1) {
        await this.editTripButton.first().click();

        await this.tripStartAddress.click();
        await this.tripStartAddress.fill(start);
        await this.page.getByText(start).click();
        await this.tripStartAddress.click(start);

        await this.tripEndAddress.click();
        await this.tripEndAddress.fill(end);
        await this.page.getByText(end).click();

        await this.tripCustomer.first().click();
        await this.page.getByRole('option', { name: value }).first().click();

        await this.tripServicePackage.click();
        await this.page.getByRole('option', { name: value1 }).first().click();

        await this.updateButton.click();
    }

    async refreshList() {
        await this.refreshListButton.first().click();
    }

    async removeStopfromTrip() {
        await this.removeStopButton.first().click();
        await this.confirmButton.click();
    }

    async reassignDriver(driver) {
        await this.reassignStopDriverButton.first().click();
        await this.teamMemberField.click();
        await this.page.getByRole('option', { name: driver }).click();
        await this.assignButton.click();
    }

    async updateStopStatus(status) {
        await this.updateStopStatusButton.first().click();
        await this.page.getByText(status).first().click();

    }

    async rescheduleTrip(status) {
        await this.editTripButton.first().click();
        await this.tripDate.click();
    }

    async clickSourceReference(sourceRef, index = 0) {
        const sourceRefLinks = this.page.getByRole('cell', { name: sourceRef });
        await sourceRefLinks.nth(index === 0 ? 0 : index - 1).click();
    }

    async selectFutureDate(daysAhead = 3) {
        await this.tripDateFilter.click(); // Open the date picker

        let futureDate = await this.page.evaluate((days) => {
            let date = new Date();
            date.setDate(date.getDate() + days);
            return date.getDate().toString(); // Extract day without leading zero
        }, daysAhead);

        // Ensure the correct date is visible and clickable
        const dateLocator = this.page.locator(`div`).filter({ hasText: new RegExp(`^${futureDate}$`) });

        await dateLocator.waitFor({ state: 'visible', timeout: 5000 }); // Ensure date is visible
        await dateLocator.click(); // Select the date
    }

    async selectPastDate(daysAgo = 3) {
        await this.tripDateFilter.click(); // Open the date picker

        let pastDate = await this.page.evaluate((days) => {
            let date = new Date();
            date.setDate(date.getDate() - days);
            return date.getDate().toString(); // Extract day without leading zero
        }, daysAgo);

        // Ensure the correct date is visible and clickable
        const dateLocator = this.page.locator(`div`).filter({ hasText: new RegExp(`^${pastDate}$`) });

        await dateLocator.waitFor({ state: 'visible', timeout: 5000 }); // Ensure date is visible
        await dateLocator.click(); // Select the date
    }


    async verifyETAdisplay(pageInstance) {
        console.log('Waiting for new tab to load');
        await pageInstance.waitForLoadState('load');

        await pageInstance.waitForSelector('[data-testid="stop-original-eta"]', {
            timeout: 200000,
        });

        console.log('ETA Value found');

        await pageInstance.getByText('Estimated Time of Arrival').waitFor({ state: 'visible', timeout: 200000 });
        console.log('Estimated Time of Arrival text found');
    }

    async verifyArrivalTimedisplay(pageInstance) {
        console.log('Waiting for new tab to load');
        await pageInstance.waitForLoadState('load');

        //Waiting for Arrival Time testID

        // await pageInstance.waitForSelector('[data-testid="stop-original-eta"]', {
        //     timeout: 200000,
        // });

        // console.log('Arrival time found');

        await pageInstance.getByText('Actual Arrival Time').waitFor({ state: 'visible', timeout: 200000 });
        console.log('Actual Arrival Time text found');
    }

    async dragStops(sourceIndex, targetIndex) {

        console.log(`Dragging stop from position ${sourceIndex} to ${targetIndex}`);

        await this.page.waitForLoadState('load');

        const source = this.page.getByText('drag_indicator').nth(sourceIndex);
        const target = this.page.getByText('drag_indicator').nth(targetIndex);

        await source.waitFor({ state: 'visible', timeout: 20000 });
        await target.waitFor({ state: 'visible', timeout: 20000 });

        const sourceBox = await source.boundingBox();
        const targetBox = await target.boundingBox();

        if (!sourceBox || !targetBox) {
            throw new Error("Bounding box not found for source or target element.");
        }

        await this.page.mouse.move(sourceBox.x + 5, sourceBox.y + 5);
        await this.page.mouse.down();
        await this.page.waitForTimeout(500);
        await this.page.mouse.move(targetBox.x + 5, targetBox.y + 5);
        await this.page.mouse.up();

        // Click Save
        await this.page.getByRole('button', { name: 'save' }).click();
    }


}
module.exports = TripPage;  // Use `module.exports` for CommonJS