//Dashboard Page = Page Object for Login Page
const { expect } = require("@playwright/test");


class DashboardPage {
    constructor(page) {
        this.page = page;
        //locator
        this.dateField = page.locator('.md-collapse > div');
        //getByRole
        this.dashboardPageButton = page.getByRole('link', { name: 'dashboard Dashboard' });
        this.dateCancelButton = page.getByRole('button', { name: 'Cancel' });
    }

    async goToDashboard() {
        await this.dashboardPageButton.click();
    }

    async selectDate(value) {      
        await this.dateField.fill(value);
        await this.dateCancelButton.click();//to close the datepicker
    }

}

module.exports = DashboardPage;  // Use `module.exports` for CommonJS  