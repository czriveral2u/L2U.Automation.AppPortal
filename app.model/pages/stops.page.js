//Stop Page = Page Object for Stops Page
const { expect } = require("@playwright/test");

const data = require('../data/test-data.json');

class StopsPage {
    constructor(page, action) {
        this.page = page;
        this.action = action;

        //locator
        this.selectAllCheckbox = page.locator('.md-table-head-label > .md-checkbox > .md-checkbox-container');
        this.bulkAssignButton = page.locator('.bulk-section > div:nth-child(2) > button').first();
        this.assignButton = page.locator('.modal-footer > button').first();
        //getByLabel
        this.sourceReference = page.getByLabel('Source Reference');
        this.customerName = page.getByLabel('Customer');
        //this.destination = page.getByLabel('Destination');
        this.customerPhone = page.getByLabel('Phone');
        this.customerEmail = page.getByLabel('Email');
        this.loadQuantity = page.getByLabel('Quantity');
        this.loadVolume = page.getByLabel('Volume');
        this.loadWeight = page.getByLabel('Weight');
        this.loadLength = page.getByLabel('Length');
        this.loadWidth = page.getByLabel('Width');
        this.loadHeight = page.getByLabel('Height');
        this.tripDateField = page.getByLabel('Trip Date', { exact: true });
        this.notesField = page.getByLabel('Notes');
        this.customField = page.getByLabel('Text field Custom');
        this.runField = page.getByLabel('Run (Optional)');
        //getByRole
        this.stopPageButton = page.getByRole('link', { name: 'place Stops' });
        this.tripPageButton = page.getByRole('link', { name: 'commute Trips' });
        this.addStopButton = page.getByRole('button', { name: 'add' });
        this.createButton = page.getByRole('button', { name: 'Create' });
        this.updateButton = page.getByRole('button', { name: 'Update' });
        this.confirmButton = page.getByRole('button', { name: 'Confirm' });
        this.dateCancelButton = page.getByRole('button', { name: 'Cancel' }).nth(1);
        this.referenceNumberView = page.getByRole('link', { name: 'Reference Number keyboard_arrow_down' });
        this.sourceReferenceView = page.getByRole('link', { name: 'Source Reference keyboard_arrow_down' });
        this.sourceReferenceOption = page.getByRole('link', { name: 'Source Reference' });
        this.exportStopsButton = page.getByRole('button', { name: 'get_app' });
        //getByTestId
        this.teamMemberField = page.getByTestId('member-carrier-id');
        this.stopTypeField = page.getByTestId('stop-type').locator('div').nth(1);
        this.teamRegionField = page.getByTestId('team-region').first();
        this.skillsField = page.getByTestId('skills-option');
        this.timeField = page.getByTestId('time').nth(1);
        this.tripDateCheckBox = page.getByTestId('trip-date-checkbox');
        this.destination = page.getByTestId('address-autocomplete');
        this.statusFilter = page.getByTestId('stop-status');

        this.trackingLink = page.getByText('add_location_alt Create');
        this.bulkChangeStatusButton = page.getByText('Change Status Pending Enroute');
        this.bulkDeleteButton = page.getByTitle('Delete Stops');
    }

    // Method to open add stop form
    async openAddStop() {
        await this.stopPageButton.click();
        await this.addStopButton.click();
    }

    async selectServicePackage(value) {
        await this.servicePackageField.click();
        await this.page.getByRole('option', { name: value }).click();
    }

    async selectTeamMember(value) {
        await this.teamMemberField.click();
        await this.page.getByRole('option', { name: value }).click();
    }

    async selectTeamRegion(value) {
        await this.teamRegionField.click();
        await this.page.getByRole('button', { name: value }).click();
    }

    async selectStopType(value) {
        await this.stopTypeField.click();
        await this.page.getByRole('option', { name: value }).click();
    }

    async fillUpSourceReference(value) {
        await this.sourceReference.fill(value);
    }

    async fillUpCustomerDetails(name, address, phone, email) {
        await this.customerName.fill(name);
        await this.destination.click();
        await this.destination.fill(address);
        await this.page.waitForTimeout(500);
        await this.page.getByText(address).click();
        await this.customerPhone.fill(phone);
        await this.customerEmail.fill(email);
    }

    async fillUpAutoCustomerDetails(name) {
        await this.customerName.click();
        await this.customerName.fill(name);
        await this.page.locator('#autocomplete-results').getByText(name).click();
    }

    async fillUpLoadDetails(quantity, volume, weight, length, width, height) {
        await this.loadQuantity.fill(quantity);
        await this.loadVolume.fill(volume);
        await this.loadWeight.fill(weight);
        await this.loadLength.fill(length);
        await this.loadWidth.fill(width);
        await this.loadHeight.fill(height);
    }

    async tickSelectDate() {
        await this.tripDateCheckBox.click();
    }

    async selectDate(value) {
        await this.tripDateField.fill(value);
        await this.dateCancelButton.click();//to close the datepicker
    }

    async selectTime(value) {
        await this.timeField.click();
        await this.page.getByRole('option', { name: value }).click();
    }

    async selectSkill(value) {
        await this.skillsField.click();
        await this.page.locator('span').filter({ hasText: value }).first().click();
    }

    async fillUpNotes(value) {
        await this.notesField.fill(value);
    }

    async fillUpCustomField(value) {
        await this.customField.fill(value);
    }

    async fillUpRun(value) {
        await this.runField.fill(value);
    }

    async createStop() {
        await this.page.waitForTimeout(500);
        await this.createButton.click();
        await this.page.waitForTimeout(2000);
    }

    async updateStop() {
        await this.page.waitForTimeout(500);
        await this.updateButton.click();
        await this.page.waitForTimeout(2000);
    }

    async selectSourceReferenceView() {
        await this.referenceNumberView.click();
        await this.sourceReferenceOption.click();
        await this.sourceReferenceView.click();
    }

    async selectStop(value) {
        await this.page.waitForTimeout(2000);
        await this.page.getByRole('cell', { name: value }).locator('div').last().click();
        await this.page.waitForTimeout(500);
    }

    async editStop(value) {
        await this.page.getByRole('row', { name: value + ' avatar' }).getByRole('button', { name: 'Edit' }).first().click();
    }

    async editStopUnassigned(value) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'Edit' }).first().click();
    }

    async exportStops(value) {
        const downloadPromise = this.page.waitForEvent('download');
        await this.exportStopsButton.click(); // Click export button
        const download = await downloadPromise;
        await download.saveAs(value);
    }

    async createTrackingLink() {
        try {
            await this.trackingLink.waitFor({ state: 'visible', timeout: 6000 });
            await this.trackingLink.click();
        } catch (error) {
            console.error('Error creating tracking link:', error);
        }
    }

    async goToStopPage() {
        await this.stopPageButton.click();
    }

    async selectAll() {
        await this.selectAllCheckbox.click();
    }

    async bulkDelete() {
        await this.bulkDeleteButton.click();
        await this.confirmButton.click();
        await this.page.waitForTimeout(500);
    }

    async deleteStop(value) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'delete' }).last().click();
        await this.confirmButton.click();
        await this.page.waitForTimeout(500);
    }

    async bulkAssign() {
        await this.bulkAssignButton.click();
        await this.teamMemberField.click();
        await this.page.getByRole('option', { name: "Automation Stop Member" }).click();
        await this.assignButton.click();
    }

    async reassignedStop(value) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'Assign' }).last().click();
        await this.teamMemberField.click();
        await this.page.getByRole('option', { name: "Automation Stop Member" }).click();
        await this.assignButton.click();
    }

    async bulkChangeStatus() {
        await this.bulkChangeStatusButton.click();
        await this.page.getByText('Enroute').first().click();
        await this.confirmButton.click();
    }

    async changeStatusStop(value) {
        await this.page.getByRole('row', { name: value + ' avatar' }).getByRole('cell', { name: 'Pending Pending Enroute' }).locator('span').last().click();
        await this.page.getByText('Complete').last().click();
    }

    async filterStatus(value) {
        await this.statusFilter.click();
        await this.page.getByRole('option', { name: value }).click();
    }

    async creationOfStop(source) {
        await this.addStopButton.click();
        //sourceRef
        await this.sourceReference.fill(source);
        //Customer
        await this.customerName.click();
        await this.customerName.fill("Customer Auto 1");
        await this.page.locator('#autocomplete-results').getByText("Customer Auto 1").click();

        await this.page.waitForTimeout(500);
        await this.createButton.click();
        await this.page.waitForTimeout(2000);
    }

    async creationOfStopAssigned(source, value) {
        await this.addStopButton.click();
        //sourceRef
        await this.sourceReference.fill(source);
        //team member
        await this.teamMemberField.click();
        await this.page.getByRole('option', { name: value }).click();

        //Customer
        await this.customerName.click();
        await this.customerName.fill("Customer Auto 1");
        await this.page.locator('#autocomplete-results').getByText("Customer Auto 1").click();

        await this.page.waitForTimeout(500);
        await this.createButton.click();
        await this.page.waitForTimeout(2000);
    }

    async creationOfStopAssignedFutureDate(source, value, customer) {
        await this.addStopButton.click();

        // Fill in source reference
        await this.sourceReference.fill(source);

        // Select assigned team member
        await this.teamMemberField.click();
        await this.page.getByRole('option', { name: value }).click();

        // Select customer
        await this.customerName.click();
        await this.customerName.fill(customer);
        await this.page.locator('#autocomplete-results').getByText(customer).click();

        // Select future date
        await this.tickSelectDate();
        let futureDate = await this.page.evaluate(() => {
            let date = new Date();
            date.setDate(date.getDate() + 3); // Set future date (e.g., 3 days ahead)
            return date.toISOString().split('T')[0]; // Format YYYY-MM-DD
        });
        await this.selectDate(futureDate.toString());

        // Create stop
        await this.createStop();
        await this.page.waitForTimeout(2000);
    }

    async creationOfStopAssignedPastDate(source, teamMember, customer) {
        await this.addStopButton.click();

        // Fill in source reference
        await this.sourceReference.fill(source);

        // Select assigned team member
        await this.teamMemberField.click();
        await this.page.getByRole('option', { name: teamMember }).click();

        // Select customer
        await this.customerName.click();
        await this.customerName.fill(customer);
        await this.page.locator('#autocomplete-results').getByText(customer).click();

        // Select past date
        await this.tickSelectDate();
        let pastDate = await this.page.evaluate(() => {
            let date = new Date();
            date.setDate(date.getDate() - 3); // Setting past date (e.g., 3 days ago)
            return date.toISOString().split('T')[0]; // Format YYYY-MM-DD
        });
        await this.selectDate(pastDate.toString());

        // Create stop
        await this.createStop();
        await this.page.waitForTimeout(2000);
    }

}


module.exports = StopsPage;  // Use `module.exports` for CommonJS  test