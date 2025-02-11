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

        this.addressField = page.getByLabel('Default Stop Address');

        this.createAccountCheckbox = page.getByTestId('create-user-account');
        this.setPasswordCheckbox = page.getByTestId('set-password');
        this.firstnameField = page.getByTestId('firstname');
        this.lastnameField = page.getByTestId('lastname');
        this.companyField = page.getByTestId('company');
        this.abnField = page.getByTestId('abn');
        this.emailField = page.getByTestId('email');
        this.phoneField = page.getByTestId('phone');
        this.passwordField = page.getByTestId('password');
        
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
        await this.page.waitForTimeout(2000);
    }

    async clickConfirmButton() {
        await this.confirmButton.click();
    }

    async deleteCustomer(value) {  
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'delete' }).last().click();
        await this.confirmButton.click();
    }

    async editCustomer(value) {  
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'Edit' }).last().click();
    }

    async clickUpdateCustomer() {
        await this.page.waitForTimeout(500);
        await this.updateButton.click();
        await this.page.waitForTimeout(2000);
    }
}

module.exports = CustomerPage;  // Use `module.exports` for CommonJS  