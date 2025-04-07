//Shipments Page = Page Object for Shipments Page
const { expect } = require("@playwright/test");

const data = require('../data/test-data.json');

class ShipmentsPage {
    constructor(page) {
        this.page = page;

        // getByLabel
        this.teamMemberField = page.getByTestId('member-carrier-id');
        this.sourceReference = page.getByLabel('Source Reference');
        this.customerName = page.getByLabel('Customer');
        this.customerPhone = page.getByLabel('Phone');
        this.customerEmail = page.getByLabel('Email');
        this.notesField = page.getByLabel('Notes');
        this.customField = page.getByLabel('Text field Custom');
        this.runField = page.getByLabel('Run (Optional)');
        this.loadQuantity = page.getByLabel('Quantity');
        this.loadVolume = page.getByLabel('Volume');
        this.loadWeight = page.getByLabel('Weight');
        this.loadLength = page.getByLabel('Length');
        this.loadWidth = page.getByLabel('Width');
        this.loadHeight = page.getByLabel('Height');
        this.tripDateField = page.getByLabel('Trip Date', { exact: true });

        // getByRole
        this.shipmentsPageButton = page.getByRole('link', { name: 'directions_car Shipments' });
        this.addShipmentButton = page.getByRole('button', { name: 'add' });
        this.createShipmentButton = page.getByRole('button', { name: 'Create' });
        this.dateCancelButton = page.getByRole('button', { name: 'Cancel' }).nth(1);
        this.referenceNumberView = page.getByRole('link', { name: 'Reference Number keyboard_arrow_down' });
        this.sourceReferenceView = page.getByRole('link', { name: 'Source Reference keyboard_arrow_down' });
        this.sourceReferenceOption = page.getByRole('link', { name: 'Source Reference' });
        this.shipmentPageButton = page.getByRole('link', { name: 'directions_car Shipments' });
        this.confirmButton = page.getByRole('button', { name: 'Confirm' });
        this.exportShipmentsButton = page.getByRole('button', { name: 'get_app' });
        this.statusFilter = page.getByTestId('shipment-status');

        // getByLocator
        this.tripDateCheckBox = page.locator('.tripdate > .md-checkbox > .md-checkbox-container');
        this.timeField = page.locator('.main-time-picker-container')
        this.selectAllCheckbox = page.locator('.md-table-head-label > .md-checkbox > .md-checkbox-container');
        this.assignButton = page.locator('.modal-footer > button').first();
        this.bulkAssignButton = page.locator('.bulk-section > div:nth-child(2) > button').first();
        this.bulkChangeStatusButton = page.getByText('Change Status');

        // getByText
        this.trackingLink = page.getByText('add_location_alt Create');
        this.bulkDeleteButton = page.getByTitle('Delete Shipments');

        //getByTestId
        this.skillsField = page.getByTestId('skills-option');
        this.clearTimeButton = page.getByTestId('time').getByLabel('Clear Selected');
        this.timeUpdateField = page.getByTestId('time').locator('svg').nth(1);
        this.teamRegionField = page.getByTestId('team-region').first();
        // this.pickup = page.getByTestId('pickup-address-form-field');
        // this.dropOff = page.getByTestId('dropoff-address-form-field');
        this.pickup = page.getByTestId('pickup-address-form-field').getByTestId('address-autocomplete');
        this.dropOff = page.getByTestId('dropoff-address-form-field').getByTestId('address-autocomplete');


    }

    async openAddShipments() {
        await this.shipmentsPageButton.click();
        await this.addShipmentButton.click();
    }

    async selectTeamMember(value) {
        await this.teamMemberField.click();
        await this.page.getByRole('option', { name: value }).click();
    }

    async fillUpSourceReference(value) {
        await this.sourceReference.fill(value);
    }

    async fillUpCustomerDetails(pickup, dropOff, customerManual, phone, email) {

        await this.pickup.click();
        await this.pickup.fill(pickup);
        await this.page.getByText(pickup).click();

        await this.dropOff.click();
        await this.dropOff.fill(dropOff);
        await this.page.getByText(dropOff).click();

        await this.customerName.fill(customerManual);

        await this.customerPhone.fill(phone);
        await this.customerEmail.fill(email);
    }

    async fillUpAutoCustomerDetails(name) {
        await this.customerName.click();
        await this.customerName.fill(name);
        await this.page.locator('#autocomplete-results').getByText(name).click();

    }

    async fillUpAddress(pickup, dropOff) {
        await this.pickup.fill(pickup);
        await this.page.waitForTimeout(1000);
        if (await this.page.getByText(pickup).isHidden()) {
            await this.pickup.fill(pickup);
            await this.pickup.press('Backspace');
            await this.pickup.press('KeyY');
            await this.page.waitForTimeout(1000);
        }
        await this.page.getByText(pickup).click();

        await this.dropOff.fill(dropOff);
        await this.page.waitForTimeout(1000);
        if (await this.page.getByText(dropOff).isHidden()) {
            await this.dropOff.fill(dropOff);
            await this.dropOff.press('Backspace');
            await this.dropOff.press('KeyS');
            await this.page.waitForTimeout(1000);
        }
        await this.page.getByText(dropOff).click();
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

    async clearApptTime(value) {
        await this.clearTimeButton.click();
    }

    async updateTime(value) {
        await this.timeUpdateField.click();
        await this.page.getByRole('option', { name: value }).click();
    }

    async selectDate(value) {
        await this.tripDateField.fill(value);
        await this.dateCancelButton.click();//to close the datepicker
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

    async createShipment() {
        await this.page.waitForTimeout(500);
        await this.createShipmentButton.click();
        await this.page.waitForTimeout(2000);

    }

    async editShipment(value) {
        await this.page.getByRole('row', { name: value + ' avatar' }).getByRole('button', { name: 'Edit' }).first().click();
    }

    async updateShipment(value) {
        await this.page.waitForTimeout(500);
        await this.page.getByRole('button', { name: 'Update' }).click();
        await this.page.waitForTimeout(3000);
    }

    async selectSourceReferenceView() {
        await this.referenceNumberView.click();
        await this.sourceReferenceOption.click();
        await this.sourceReferenceView.click();
    }

    async selectTeamRegion(value) {
        await this.teamRegionField.click();
        await this.page.getByRole('button', { name: value }).click();
    }

    async selectDropoffOptions() {
        await this.page.getByRole('button', { name: 'Drop off Options' }).click();
    }

    async selectPickupOptions() {
        await this.page.getByRole('button', { name: 'Pickup Options' }).click();
    }

    async selectShipment(value) {
        await this.page.waitForTimeout(2000);
        await this.page.getByRole('cell', { name: value }).locator('div').last().click();
        await this.page.waitForTimeout(500);
    }

    async createTrackingLink() {
        try {
            await this.trackingLink.waitFor({ state: 'visible', timeout: 6000 });
            await this.trackingLink.click();
        } catch (error) {
            console.error('Error creating tracking link:', error);
        }
    }

    async creationOfShipment(source, pickup, dropOff) {
        await this.addShipmentButton.click();
        //sourceRef
        await this.sourceReference.fill(source);
        //Customer
        await this.customerName.click();
        await this.customerName.fill("Customer Auto 1");
        await this.page.locator('#autocomplete-results').getByText("Customer Auto 1").click();

        await this.pickup.fill(pickup);
        await this.page.waitForTimeout(1000);
        if (await this.page.getByText(pickup).isHidden()) {
            await this.pickup.fill(pickup);
            await this.pickup.press('Backspace');
            await this.pickup.press('KeyY');
            await this.page.waitForTimeout(1000);
        }
        await this.page.getByText(pickup).click();

        await this.dropOff.fill(dropOff);
        await this.page.waitForTimeout(1000);
        if (await this.page.getByText(dropOff).isHidden()) {
            await this.dropOff.fill(dropOff);
            await this.dropOff.press('Backspace');
            await this.dropOff.press('KeyS');
            await this.page.waitForTimeout(1000);
        }
        await this.page.getByText(dropOff).click();

        await this.page.waitForTimeout(500);
        await this.createShipmentButton.click();
        await this.page.waitForTimeout(2000);
    }


    async creationOfAssignedShipment(source, pickup, dropOff, value, customer) {

        await this.addShipmentButton.click();
        //sourceRef
        await this.sourceReference.fill(source);
        //TeamMember
        await this.teamMemberField.click();
        await this.page.getByRole('option', { name: value }).click();

        await this.customerName.click();
        await this.customerName.fill(customer);
        await this.page.locator('#autocomplete-results').getByText(customer).click();

        await this.pickup.fill(pickup);
        await this.page.waitForTimeout(1000);
        if (await this.page.getByText(pickup).isHidden()) {
            await this.pickup.fill(pickup);
            await this.pickup.press('Backspace');
            await this.pickup.press('KeyY');
            await this.page.waitForTimeout(1000);
        }
        await this.page.getByText(pickup).click();

        await this.dropOff.fill(dropOff);
        await this.page.waitForTimeout(1000);
        if (await this.page.getByText(dropOff).isHidden()) {
            await this.dropOff.fill(dropOff);
            await this.dropOff.press('Backspace');
            await this.dropOff.press('KeyS');
            await this.page.waitForTimeout(1000);
        }
        await this.page.getByText(dropOff).click();

        await this.page.waitForTimeout(500);
        await this.createShipmentButton.click();
        await this.page.waitForTimeout(2000);

    }

    async creationOfAssignedShipmentFutureDate(source, pickup, dropOff, teamMember, customer) {
        await this.addShipmentButton.click();

        // Fill in source reference
        await this.sourceReference.fill(source);

        // Select assigned team member
        await this.teamMemberField.click();
        await this.page.getByRole('option', { name: teamMember }).click();

        // Select customer
        await this.customerName.click();
        await this.customerName.fill(customer);
        await this.page.locator('#autocomplete-results').getByText(customer).click();

        // Fill pickup and drop-off addresses
        await this.pickup.fill(pickup);
        await this.page.waitForTimeout(1000);
        if (await this.page.getByText(pickup).isHidden()) {
            await this.pickup.fill(pickup);
            await this.pickup.press('Backspace');
            await this.pickup.press('KeyY');
            await this.page.waitForTimeout(1000);
        }
        await this.page.getByText(pickup).click();

        await this.dropOff.fill(dropOff);
        await this.page.waitForTimeout(1000);
        if (await this.page.getByText(dropOff).isHidden()) {
            await this.dropOff.fill(dropOff);
            await this.dropOff.press('Backspace');
            await this.dropOff.press('KeyS');
            await this.page.waitForTimeout(1000);
        }
        await this.page.getByText(dropOff).click();

        // Select future date
        await this.tickSelectDate();
        let futureDate = await this.page.evaluate(() => {
            let date = new Date();
            date.setDate(date.getDate() + 3); // Setting future date (e.g., 3 days from today)
            return date.toISOString().split('T')[0]; // Format YYYY-MM-DD
        });
        await this.selectDate(futureDate.toString());

        // Create shipment
        await this.createShipment();
        await this.page.waitForTimeout(2000);
    }

    async creationOfAssignedShipmentPastDate(source, pickup, dropOff, teamMember, customer) {
        await this.addShipmentButton.click();

        // Fill in source reference
        await this.sourceReference.fill(source);

        // Select assigned team member
        await this.teamMemberField.click();
        await this.page.getByRole('option', { name: teamMember }).click();

        // Select customer
        await this.customerName.click();
        await this.customerName.fill(customer);
        await this.page.locator('#autocomplete-results').getByText(customer).click();

        // Fill pickup and drop-off addresses
        await this.pickup.fill(pickup);
        await this.page.waitForTimeout(1000);
        if (await this.page.getByText(pickup).isHidden()) {
            await this.pickup.fill(pickup);
            await this.pickup.press('Backspace');
            await this.pickup.press('KeyY');
            await this.page.waitForTimeout(1000);
        }
        await this.page.getByText(pickup).click();

        await this.dropOff.fill(dropOff);
        await this.page.waitForTimeout(1000);
        if (await this.page.getByText(dropOff).isHidden()) {
            await this.dropOff.fill(dropOff);
            await this.dropOff.press('Backspace');
            await this.dropOff.press('KeyS');
            await this.page.waitForTimeout(1000);
        }
        await this.page.getByText(dropOff).click();

        // Select past date
        await this.tickSelectDate();
        let pastDate = await this.page.evaluate(() => {
            let date = new Date();
            date.setDate(date.getDate() - 3); // Setting past date (e.g., 3 days ago)
            return date.toISOString().split('T')[0]; // Format YYYY-MM-DD
        });
        await this.selectDate(pastDate.toString());

        // Create shipment
        await this.createShipment();
        await this.page.waitForTimeout(2000);
    }


    async goToShipmentPage() {
        await this.shipmentPageButton.click();
    }

    async selectAll() {
        await this.selectAllCheckbox.click();
    }

    async bulkDelete() {
        await this.bulkDeleteButton.click();
        await this.confirmButton.click();
    }

    async deleteShipment(value) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'delete' }).last().click();
        await this.confirmButton.click();
        await this.page.waitForTimeout(500);
    }

    async reassignedShipment(value) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'Assign' }).last().click();
        await this.teamMemberField.click();
        await this.page.getByRole('option', { name: "Automation Ship Another" }).click();
        await this.assignButton.click();
    }

    async bulkAssign() {
        await this.bulkAssignButton.click();
        await this.teamMemberField.click();
        await this.page.getByRole('option', { name: "Automation Ship Another" }).click();
        await this.assignButton.click();
    }

    async changeStatusShipment(value) {
        await this.page.getByRole('row', { name: value + ' avatar' }).getByRole('cell', { name: 'Pending Pending Enroute' }).locator('span').last().click();
        await this.page.getByText('Complete').last().click();
    }

    async bulkChangeStatus() {
        await this.bulkChangeStatusButton.click();
        await this.page.getByText('Picked Up').first().click();
        await this.confirmButton.click();
    }

    async exportShipments(value) {
        const downloadPromise = this.page.waitForEvent('download');
        await this.exportShipmentsButton.click(); // Click export button
        const download = await downloadPromise;
        await download.saveAs(value);
    }

    async filterStatus(value) {
        await this.statusFilter.click();
        await this.page.getByRole('option', { name: value }).click();
    }


}

module.exports = ShipmentsPage;
