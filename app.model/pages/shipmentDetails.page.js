//Shipment Details Page = Page Object for Shipment Details Page
const { expect } = require("@playwright/test");

const data = require('../data/test-data.json');

class ShipmentDetailsPage {
    constructor(page) {
        this.page = page;
        //locator

        //getByLabel
        this.descriptionField = page.getByLabel('Description');
        this.amountField = page.getByLabel('Amount');
        this.noteField = page.getByLabel('', { exact: true });
        this.barcodeField = page.getByLabel('Barcode');
        this.serviceField = page.getByLabel('Service');
        this.installationTimeField = page.getByLabel('Installation Time In Minutes');
        this.serviceDescriptionField = page.getByLabel('Alternative Description /');
        this.quantityField = page.getByLabel('Quantity');
        //getByRole
        this.addChargeButton = page.getByRole('button', { name: 'Add Charge' });
        this.addCostButton = page.getByRole('button', { name: 'Add Cost' });
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.editButton = page.getByRole('button', { name: 'edit', exact: true })
        this.deleteButton = page.getByRole('button', { name: 'delete' });
        this.confirmButton = page.getByRole('button', { name: 'Confirm' });
        this.addNoteButton = page.getByRole('button', { name: 'Add note' });
        this.addItemButton = page.getByRole('button', { name: 'Add Item' });
        this.downloadLabelsButton = page.getByRole('button', { name: 'Download Labels' })
        this.downloadPODButton = page.getByRole('button', { name: 'Download Proof Of Delivery PDF' })

        //getByText
        this.statusButton = this.page.getByText('Pending');
    }

    async clickAddCharge() {
        await this.addChargeButton.click();
    }

    async fillUpChargeValue(description, amount) {
        await this.descriptionField.fill(description);
        await this.amountField.fill(amount);
        await this.saveButton.click();
        await this.page.waitForTimeout(2000);
    }

    async editChargeValue(amount) {
        await expect(this.descriptionField).toBeDisabled();
        await this.amountField.fill(amount);
        await this.saveButton.click();
        await this.page.waitForTimeout(2000);
    }

    async verifyChargeValue(description, amount) {
        await expect(this.getByRole('rowgroup')).toContainText(description);
        await expect(this.getByRole('rowgroup')).toContainText(amount);
    }

    async clickEditCharge() {
        await this.editButton.click();
    }

    async clickDeleteCharge() {
        await this.deleteButton.click();
        await this.confirmButton.click();
    }

    async clickAddCost() {
        await this.addCostButton.click();
    }

    async clickAddNote() {
        await this.addNoteButton.click();
    }

    async clickAddItem() {
        await this.addItemButton.click();
    }

    async fillUpNote(note) {
        await this.noteField.fill(note);
        await this.saveButton.click();
        await this.page.waitForTimeout(2000);
    }

    async fillUpItemValue(barcode, description) {
        await this.barcodeField.fill(barcode);
        await this.descriptionField.fill(description);
        await this.saveButton.click();
        await this.page.waitForTimeout(2000);
    }

    async editItemValue(barcode, description) {
        await this.barcodeField.fill(barcode);
        await this.descriptionField.fill(description);
        await this.saveButton.click();
        await this.page.waitForTimeout(2000);
    }

    async clickEditItem() {
        await this.editButton.click();
    }

    async clickDeleteItem() {
        await this.deleteButton.click();
        await this.confirmButton.click();
    }

    async fillUpCostValue(description, amount) {
        await this.descriptionField.fill(description);
        await this.amountField.fill(amount);
        await this.saveButton.click();
        await this.page.waitForTimeout(2000);
    }

    async editCostValue(amount) {
        await expect(this.descriptionField).toBeDisabled();
        await this.amountField.fill(amount);
        await this.saveButton.click();
        await this.page.waitForTimeout(2000);
    }

    async verifyCostValue(description, amount) {
        await expect(this.getByRole('rowgroup')).toContainText(description);
        await expect(this.getByRole('rowgroup')).toContainText(amount);
    }

    async clickEditCost() {
        await this.editButton.click();
    }

    async clickDeleteCost() {
        await this.deleteButton.click();
        await this.confirmButton.click();
    }

    async clickDownloadLabels() {
        await this.downloadLabelsButton.click();
    }

    async clickDownloadPOD() {
        await this.downloadPODButton.click();
    }

    async changeStatusShipment(value) {
        await this.statusButton.first().click(),
        await this.page.getByText(value).click();
    }

}

module.exports = ShipmentDetailsPage;  // Use `module.exports` for CommonJS  