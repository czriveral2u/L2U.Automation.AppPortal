//Shipments Page = Page Object for Shipments Page
const { expect } = require("@playwright/test");
const data = require('../data/test-data.json');

class ShipmentsPage {
    constructor(page) {
        this.page = page;

        // getByLabel
        this.teamMemberField = page.getByLabel('Unassigned Loading...');
        this.sourceReference = page.getByLabel('Source Reference');
        this.pickup = page.getByLabel('Pickup');
        this.dropOff = page.getByLabel('Drop off');
        this.customerName = page.getByLabel('Name');
        this.customerPhone = page.getByLabel('Phone');
        this.customerEmail = page.getByLabel('Email');
        this.loadQuantity = page.getByLabel('Quantity');
        this.loadVolume = page.getByLabel('Volume');
        this.loadWeight = page.getByLabel('Weight');
        this.loadLength = page.getByLabel('Length');
        this.loadWidth = page.getByLabel('Width');
        this.loadHeight = page.getByLabel('Height');

        // getByRole
        this.shipmentsPageButton = page.getByRole('link', { name: 'directions_car Shipments' });
        this.addShipmentButton = page.getByRole('button', { name: 'add' });
        this.createShipmentButton = page.getByRole('button', { name: 'Create' });

        // getByLocator
        this.tripDateCheckBox = page.locator('.tripdate > .md-checkbox > .md-checkbox-container');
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

    async fillUpCustomerDetails(pickup, dropOff, name, phone, email) {
        await this.pickup.click();
        await this.pickup.fill(pickup);
        await this.page.getByText(pickup).click();
        await this.dropOff.click();
        await this.dropOff.fill(dropOff);
        await this.page.getByText(dropOff).click();
        await this.customerName.fill(name);
        await this.customerPhone.fill(phone);
        await this.customerEmail.fill(email);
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

    async createShipment() {
        await this.createShipmentButton.click();
        await this.page.waitForTimeout(1000);
    }
}

module.exports = ShipmentsPage;
