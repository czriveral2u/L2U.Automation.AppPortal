//Dashboard Page = Page Object for Login Page
const { expect } = require("@playwright/test");


class DashboardPage {
    constructor(page) {
        this.page = page;
        //locator
        this.dateField = page.getByTestId('selected-date');
        //getByRole
        this.dashboardPageButton = page.getByRole('link', { name: 'dashboard Dashboard' });
        this.dateCancelButton = page.getByRole('button', { name: 'Cancel' });
    }

    async goToDashboard() {
        await this.dashboardPageButton.click();
    }

    async selectFutureDate(daysAhead = 3) {
        await this.dateField.click(); // Open the date picker

        let futureDate = await this.page.evaluate((days) => {
            let date = new Date();
            date.setDate(date.getDate() + days);
            return date.getDate().toString(); // Extract day without leading zero
        }, daysAhead);

        // Ensure the correct date is visible and clickable
        const dateLocator = this.page.locator(`div`).filter({ hasText: new RegExp(`^${futureDate}$`) });

        await dateLocator.waitFor({ state: 'visible', timeout: 5000 }); // Ensure date is visible
        await dateLocator.click(); // Select the date
        await this.page.waitForTimeout(2000);
    }

    async selectPastDate(daysAgo = 3) {
        await this.dateField.click(); // Open the date picker

        let pastDate = await this.page.evaluate((days) => {
            let date = new Date();
            date.setDate(date.getDate() - days);
            return date.getDate().toString(); // Extract day without leading zero
        }, daysAgo);

        // Ensure the correct date is visible and clickable
        const dateLocator = this.page.locator(`div`).filter({ hasText: new RegExp(`^${pastDate}$`) });

        await dateLocator.waitFor({ state: 'visible', timeout: 5000 }); // Ensure date is visible
        await dateLocator.click(); // Select the date
        await this.page.waitForTimeout(2000);

    }

}

module.exports = DashboardPage;  // Use `module.exports` for CommonJS  