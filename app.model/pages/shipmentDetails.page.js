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
        this.noteField = page.getByLabel('', { exact: true }).click();

        //getByRole
        this.addChargeButton = page.getByRole('button', { name: 'Add Charge' });
        this.addCostButton = page.getByRole('button', { name: 'Add Cost' });
        this.addNoteButton = page.getByRole('button', { name: 'Add note' }).click();
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.editButton = page.getByRole('button', { name: 'edit', exact: true })
        this.deleteButton = page.getByRole('button', { name: 'delete' });
        this.confirmButton = page.getByRole('button', { name: 'Confirm' });

        //getByText
    }

    async clickAddCharge() {
        await this.addChargeButton.click();
    }

    async fillUpChargeValue(description, amount) {
        await this.descriptionField.fill(description);
        await this.amountField.fill(amount);
        await this.saveButton.click();
    }

    async editChargeValue(amount) {
        await expect(this.descriptionField).toBeDisabled();
        await this.amountField.fill(amount);
        await this.saveButton.click();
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

    async fillUpCostValue(description, amount) {
        await this.descriptionField.fill(description);
        await this.amountField.fill(amount);
        await this.saveButton.click();
    }

    async clickAddNote() {
        await this.addNoteButton.click();
    }

    async fillUpNote(note) {
        await this.noteField.fill(note);
        await this.saveButton.click();
    }


    async editCostValue(amount) {
        await expect(this.descriptionField).toBeDisabled();
        await this.amountField.fill(amount);
        await this.saveButton.click();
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
}

module.exports = ShipmentDetailsPage;  // Use `module.exports` for CommonJS  