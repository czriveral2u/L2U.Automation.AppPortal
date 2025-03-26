//Run Schedule Page = Page Object for Login Page
const { expect } = require("@playwright/test");


class RunSchedulePage {
    constructor(page) {
        this.page = page;

        this.settingsPageButton = page.getByRole('link', { name: 'settings Settings' });
        this.runSchedPageButton = page.getByRole('link', { name: 'RS Run Schedules' }); 
        this.createRunSchedButton = page.getByTitle('Create Run Schedule')

        this.rsNameField = page.getByLabel('Name')
        this.rsNumberField = page.getByTestId('run-number')
        this.rsTeamMemberField = page.getByTestId('member-carrier-id')
        this.rsCustomerField = page.getByLabel('Customer').last();
        this.createButton = page.getByRole('button', { name: 'Create' });
        this.confirmButton = page.getByRole('button', { name: 'Confirm' });
        this.importButton = page.getByRole('button', { name: 'publish' })
        this.uploadButton = page.getByTestId('upload-file');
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
        //await this.rsNumberField.fill(number);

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
}

module.exports = RunSchedulePage;  // Use `module.exports` for CommonJS  