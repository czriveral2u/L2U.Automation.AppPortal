//Stop Page = Page Object for Stops Page
const { expect } = require("@playwright/test");

const data  = require('../data/test-data.json');

class StopsPage {
    constructor(page) {
        this.page = page;
        //locator
        this.tripDateCheckBox = page.locator('.tripdate > .md-checkbox > .md-checkbox-container');
        //this.stopTypeField = page.locator('div:nth-child(3) > .md-field > .v-select').click();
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
        this.tripDateField = page.getByLabel('Trip Date', { exact: true });
        //getByRole
        this.stopPageButton = page.getByRole('link', { name: 'place Stops' });
        this.tripPageButton = page.getByRole('link', { name: 'commute Trips' });
        this.addStopButton = page.getByRole('button', { name: 'add' });
        this.createButton = page.getByRole('button', { name: 'Create' });
        this.updateButton = page.getByRole('button', { name: 'Update' });
        this.dateCancelButton = page.getByRole('button', { name: 'Cancel' }).nth(1);
        this.referenceNumberView = page.getByRole('link', { name: 'Reference Number keyboard_arrow_down' });
        this.sourceReferenceView = page.getByRole('link', { name: 'Source Reference keyboard_arrow_down' });
        this.sourceReferenceOption = page.getByRole('link', { name: 'Source Reference' });
        this.exportStopsButton = page.getByRole('button', { name: 'get_app' });       
        //getByText
        //this.selectDate = page.getByText('20', { exact: true });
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

    async openStopDetails(value) {  
        const page1Promise = this.page.waitForEvent('popup');
        await this.page.getByRole('link', { name: value }).click();
        const page1 = await page1Promise;
        await page1.waitForLoadState('domcontentloaded');
    }
    
    async editStop(value) {  
        await this.page.getByRole('row', { name: value +' avatar' }).getByRole('button', { name: 'Edit' }).first().click();
    }

    async exportStops(value) {       
        await this.stopPageButton.click(); // Navigate to Stops page
        const downloadPromise = this.page.waitForEvent('download');
        await this.exportStopsButton.click(); // Click export button
        const download = await downloadPromise;
        await download.saveAs(value);
    }
}

module.exports = StopsPage;  // Use `module.exports` for CommonJS  