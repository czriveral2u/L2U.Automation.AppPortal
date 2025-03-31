//Run Schedule Page = Page Object for Login Page
const { expect } = require("@playwright/test");


class RunSchedulePage {
    constructor(page) {
        this.page = page;

        this.settingsPageButton = page.getByRole('link', { name: 'settings Settings' });
        this.runSchedPageButton = page.getByRole('link', { name: 'RS Run Schedules' }); 
        this.createRunSchedButton = page.getByTitle('Create Run Schedule')

        this.rsNameField = page.getByTestId('run-name')
        this.rsNumberField = page.getByTestId('run-number')
        this.rsTeamMemberField = page.getByTestId('member-carrier-id')
        this.rsCustomerField = page.getByLabel('Customer').last();
        this.createButton = page.getByRole('button', { name: 'Create' });
        this.confirmButton = page.getByRole('button', { name: 'Confirm' });
        this.importButton = page.getByRole('button', { name: 'publish' })
        this.uploadButton = page.getByTestId('upload-file');

        this.addStopButton = page.getByRole('button', { name: 'Add Stop' })
        this.addShipmentButton = page.getByRole('button', { name: 'Add Shipment' })
        this.stopDestination = page.getByLabel('Destination')
        this.updateButton = page.getByRole('button', { name: 'Update' })

        this.pickupShipmentAddress = page.getByLabel('Pickup')
        this.dropOffShipmentAddress = page.getByLabel('Drop off')
        
        this.editButton = page.getByRole('button', { name: 'edit', exact: true });
        this.deleteButton = page.getByRole('button', { name: 'delete' });
        this.confirmButton = page.getByRole('button', { name: 'Confirm' });
    }

    async goToRunSchedule() {
        await this.runSchedPageButton.click();
    }

    async goToSettingsPage() {
        await this.settingsPageButton.click();
    }
    
    async createRunSched() {
        await this.createRunSchedButton.click();
    }

    async inputRunSchedDetails(name, number, teamMember, customer) {
        await this.rsNameField.fill(name);
        await this.rsNumberField.fill(number);

        await this.rsTeamMemberField.click();
        await this.page.getByRole('option', { name: teamMember }).click();

        
        await this.rsCustomerField.click();
        await this.rsCustomerField.fill(customer);
        await this.page.locator('#autocomplete-results').getByText(customer).click();
    }

    async createRunSchedule() {
        await this.page.waitForTimeout(500);
        await this.createButton.click();
        await this.page.waitForTimeout(2000);
    }

    async deleteRunSchedule(value) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'delete' }).last().click();
        await this.confirmButton.click();
        await this.page.waitForTimeout(500);
    }

    async importRunSchedule(value) {
        await this.importButton.click();
        await this.uploadButton.setInputFiles(value);
        await this.page.waitForTimeout(500);
    }

    async openAddStop() {
        await this.addStopButton.click();
    }   

    async inputStopDetails(address) {
        await this.stopDestination.click();
        await this.stopDestination.fill(address);
        await this.page.waitForTimeout(500);
        await this.page.getByText(address).click();
        await this.page.waitForTimeout(2000);
    }   

    async clickCreateButton() {
        await this.createButton.click();
        await this.page.waitForTimeout(5000);
    } 

    async editRunStop() {
        await this.editButton.click();
    }

    async clickUpdateButton() {
        await this.updateButton.click();
        await this.page.waitForTimeout(5000);
    } 

    async deleteRunStop() {
        await this.deleteButton.click();
        await this.confirmButton.click();
        await this.page.waitForTimeout(5000);
    }

    async openAddShipment() {
        await this.addShipmentButton.click();
    }   

    async inputShipmentDetails(pickupAddress, dropOffAddress) {
        await this.pickupShipmentAddress.click();
        await this.pickupShipmentAddress.fill(pickupAddress);
        await this.page.waitForTimeout(500);
        await this.page.getByText(pickupAddress).click();

        await this.dropOffShipmentAddress.click();
        await this.dropOffShipmentAddress.fill(dropOffAddress);
        await this.page.waitForTimeout(500);
        await this.page.getByText(dropOffAddress).click();
        await this.page.waitForTimeout(2000);
    }   

    async editRunShipment() {
        await this.editButton.first().click();
    }

    async deleteRunShipment() {
        await this.deleteButton.first().click();
        await this.confirmButton.click();
        await this.page.waitForTimeout(5000);
    }
    
}

module.exports = RunSchedulePage;  // Use `module.exports` for CommonJS  