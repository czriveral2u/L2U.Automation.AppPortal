//Customer Page = Page Object for Login Page
const { expect } = require("@playwright/test");

class CustomerPage {
    constructor(page) {
        this.page = page;
        //locator
        //getByRole
        this.customerPageButton = page.getByRole('link', { name: 'contact_page Customers' });
        this.addCustomerButton = page.getByRole('button', { name: 'add' });
        this.createButton = page.getByRole('button', { name: 'Create' });
        this.updateButton = page.getByRole('button', { name: 'Update' });
        this.confirmButton = page.getByRole('button', { name: 'Confirm' });
        this.exportCustomerButton = page.getByRole('button', { name: 'get_app' });
        this.importCustomerButton = page.getByRole('button', { name: 'publish' });

        this.downloadTemplateButton = page.getByText('Download Template');

        this.addressField = page.getByLabel('Default Stop Address');
        this.teamRegionSearch = page.getByLabel('Search for option').locator('span').first();
        this.searchButton = page.getByRole('button', { name: 'search' });

        this.searchField = page.getByPlaceholder('Search');
      
        this.createAccountCheckbox = page.getByTestId('create-user-account');
        this.setPasswordCheckbox = page.getByTestId('set-password');
        this.firstnameField = page.getByTestId('firstname');
        this.lastnameField = page.getByTestId('lastname');
        this.companyField = page.getByTestId('company');
        this.abnField = page.getByTestId('abn');
        this.emailField = page.getByTestId('email');
        this.phoneField = page.getByTestId('phone');
        this.passwordField = page.getByTestId('password');
        this.teamRegionField = page.getByTestId('team-region').nth(1);
        this.uploadButton = page.getByTestId('upload-file');
        
    }

    async openAddCustomer() {
        await this.customerPageButton.click();
        await this.addCustomerButton.click();
    }

    async inputCustomerDetails(fname, lname, company, abn, address, email, phone) {
        await this.firstnameField.fill(fname);
        await this.lastnameField.fill(lname);
        await this.companyField.fill(company);
        await this.abnField.fill(abn);
        await this.addressField.click();
        await this.page.waitForTimeout(500);
        await this.addressField.fill(address);
        await this.page.waitForTimeout(500);
        await this.page.getByText(address).click();
        await this.emailField.fill(email);
        await this.phoneField.fill(phone);
    }

    async selectTeamRegion(value) {
        await this.teamRegionField.click();
        await this.page.getByRole('button', { name: value }).click();
    }

    async selectCreateWithAccount() {
        await this.createAccountCheckbox.click();
    }

    async inputPassword(password) {
        await this.setPasswordCheckbox.click();
        await this.passwordField.fill(password);
    }

    async clickCreateCustomer() {
        await this.page.waitForTimeout(500);
        await this.createButton.click();
        await this.page.waitForTimeout(4000);
    }

    async clickConfirmButton() {
        await this.confirmButton.click();
    }

    async deleteCustomer(value) {  
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'delete' }).last().click();
        await this.confirmButton.click();
        await this.page.waitForTimeout(2000);
    }

    async editCustomer(value) {  
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'Edit' }).last().click();
    }

    async clickUpdateCustomer() {
        await this.page.waitForTimeout(500);
        await this.updateButton.click();
        await this.page.waitForTimeout(2000);
    }

    async goToCustomerPage() {
        await this.customerPageButton.click();
    }

    async exportCustomer(value) {
        const downloadPromise = this.page.waitForEvent('download');
        await this.exportCustomerButton.click(); // Click export button
        const download = await downloadPromise;
        await download.saveAs(value);
    }

    async downloadCustomerTemplate(value) {
        const downloadPromise = this.page.waitForEvent('download');
        await this.downloadTemplateButton.click(); // Click export button
        const download = await downloadPromise;
        await download.saveAs(value);
    }

    async searchTeamRegion(value) {
        await this.teamRegionSearch.click();
        await this.page.getByText(value).click();
    }

    async searchCustomer(value) {
        await this.searchField.click();  
        await this.searchField.fill(value);
        await this.searchButton.click();
    }

    async importCustomer(value) {
        await this.uploadButton.setInputFiles(value);
        await this.page.waitForTimeout(500);
    }

}

module.exports = CustomerPage;  // Use `module.exports` for CommonJS  