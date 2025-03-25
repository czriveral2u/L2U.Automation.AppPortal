//Stop Details Page = Page Object for Stops Details Page
const { expect } = require("@playwright/test");

const data  = require('../data/test-data.json');

class StopsDetailsPage {
    constructor(page) {
        this.page = page;
        //locator
        
        //getByLabel
        this.barcodeField = page.getByLabel('Barcode');
        this.descriptionField = page.getByLabel('Description');
        this.amountField = page.getByLabel('Amount');
        this.serviceField = page.getByLabel('Service');
        this.installationTimeField = page.getByLabel('Installation Time In Minutes');
        this.serviceDescriptionField = page.getByLabel('Alternative Description /');
        this.quantityField = page.getByLabel('Quantity');
        
        this.noteField = page.getByLabel('', { exact: true });
        //getByRole
        this.addChargeButton = page.getByRole('button', { name: 'Add Charge' });
        this.addCostButton = page.getByRole('button', { name: 'Add Cost' });
        this.addNoteButton = page.getByRole('button', { name: 'Add note' });
        this.addItemButton = page.getByRole('button', { name: 'Add Item' });
        this.addServiceButton = page.getByRole('button', { name: 'Add Service' });
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.editButton = page.getByRole('button', { name: 'edit', exact: true });
        this.deleteButton = page.getByRole('button', { name: 'delete' });
        this.confirmButton = page.getByRole('button', { name: 'Confirm' });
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

    async clickEditCost() {
        await this.editButton.click();
    }

    async clickDeleteCost() {
        await this.deleteButton.click();
        await this.confirmButton.click();
    }

    async clickAddNote() {
        await this.addNoteButton.click();
    }

    async fillUpNote(note) {
        await this.noteField.fill(note);
        await this.saveButton.click();
        await this.page.waitForTimeout(2000);
    }

    async clickAddItem() {
        await this.addItemButton.click();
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

    async clickAddService() {
        await this.addServiceButton.click();
    }

    async fillUpServiceValue(service, description, quantity) {
        await this.serviceField.fill(service);
        await this.page.locator('#autocomplete-results').getByText(service).click();
        await this.serviceDescriptionField.fill(description);
        await this.quantityField.fill(quantity);
        await this.saveButton.click();
        await this.page.waitForTimeout(2000);
    }

    async clickDeleteService() {
        await this.deleteButton.click();
        await this.confirmButton.click();
    }

    async clickDownloadLabels() {
        await this.downloadLabelsButton.click();
    }

    async clickDownloadPOD() {
        await this.downloadPODButton.click();
    }

    async verifyETA() {
        await expect(this.page.getByTestId('stop-original-eta')).toBeVisible();
    }

    async changeStatusStop(value) {
        await this.statusButton.first().click(),
        await this.page.getByText(value).click();
    }
}

module.exports = StopsDetailsPage;  // Use `module.exports` for CommonJS  