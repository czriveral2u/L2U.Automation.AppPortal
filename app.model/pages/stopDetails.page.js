//Stop Details Page = Page Object for Stops Details Page
const { expect } = require("@playwright/test");

const data  = require('../data/test-data.json');

class StopsDetailsPage {
    constructor(page) {
        this.page = page;
        //locator
        
        //getByLabel
     
        //getByRole
        this.editButton = page.getByRole('button', { name: 'Edit' });
        //getByText
    }

    // Method to open add stop form
    async openEditModal() {
        await this.editButton.click();
    }
}

module.exports = StopsDetailsPage;  // Use `module.exports` for CommonJS  