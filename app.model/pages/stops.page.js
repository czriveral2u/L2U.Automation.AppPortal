//Stop Page = Page Object for Stops Page
const { expect } = require("@playwright/test");

const data  = require('../data/test-data.json');

class StopsPage {
    constructor(page) {
        this.page = page;
        //this.servicePackageField = page.locator('/html/body/div[2]/div/div/div[3]/div/div/div[1]/div');
        //getByLabel
        //this.servicePackageField = page.getByText('Service Package');
        this.teamMemberField = page.getByLabel('Unassigned Loading...');
        this.sourceReference = page.getByLabel('Source Reference');
        this.customerName = page.getByLabel('Name');
        this.destination = page.getByLabel('Destination');
        this.customerPhone = page.getByLabel('Phone');
        this.customerEmail = page.getByLabel('Email');
        this.loadQuantity = page.getByLabel('Quantity');
        this.loadVolume = page.getByLabel('Volume');
        this.loadWeight = page.getByLabel('Weight');
        this.loadLength = page.getByLabel('Length');
        this.loadWidth = page.getByLabel('Width');
        this.loadHeight = page.getByLabel('Height');
        //getByRole
        this.stopPageButton = page.getByRole('link', { name: 'place Stops' });
        this.tripPageButton = page.getByRole('link', { name: 'commute Trips' });
        this.addStopButton = page.getByRole('button', { name: 'add' });
        this.createButton = page.getByRole('button', { name: 'Create' });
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

    async fillUpSourceReference(value) {
        await this.sourceReference.fill(value);
    }

    async fillUpCustomerDetails(name, destination, phone, email) {
        await this.customerName.fill(name);
        await this.destination.fill(destination);
        await this.page.getByText(destination).click();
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

    async createStop() {
        await this.createButton.click();
        await this.tripPageButton.click();
    }

}

module.exports = StopsPage;  // Use `module.exports` for CommonJS  