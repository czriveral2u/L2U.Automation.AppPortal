//Base Page = Use for Common Functionality
const { expect } = require("@playwright/test");
const data  = require('../data/test-data.json');
const fs = require('fs');

class CommonAction {
    constructor(page) {
        this.page = page;
        this.menuBarButton = page.getByRole('button', { name: 'view_list' });
    }

    // Method to navigate to App Portal
    async navigateToApp() {
        await this.page.goto(data.appURL);
        await this.page.waitForLoadState('domcontentloaded');
    }

    // Method to navigate to a specific URL
    async navigateToURL(value) {
        await this.page.goto(value);
        await this.page.waitForLoadState('domcontentloaded');
    }

    // Method to navigate to check page existence
    async checkPageExistence(value) {
        await this.page.waitForLoadState('domcontentloaded');
        await expect(this.page, value + ' page should be displayed').toHaveTitle(value);
    }

    // Method to navigate to check page existence
    async checkHeadingExistence(value) {
        await this.page.waitForTimeout(1000);
        await expect(this.page.getByRole('heading', { name: value, exact: true }), value + ' should be displayed').toBeVisible();
    }

    // Method to fix to check page existence
    async fixedMenuBar(value) {
        await this.menuBarButton.click();
    }

    // Method to get next day
    async getFutureDate() {
        const today = new Date();
        const futureDate = new Date(today);
        futureDate.setDate(futureDate.getDate() + 1);

        let formattedDate = await this.formatDate(futureDate); //format date
        
        return formattedDate;
    }

    async getCurrentDate() {
        const today = new Date();

        let formattedDate = await this.formatDate(today); //format date
        
        return formattedDate;
    }

    //Method to format Date
    async formatDate(date) {
        var d = new Date(date),
            month = '' + (d.getMonth() + 1),
            day = '' + d.getDate(),
            year = d.getFullYear();
    
        if (month.length < 2) 
            month = '0' + month;
        if (day.length < 2) 
            day = '0' + day;

        let yyyymmdd = [year, month, day].join('-');
        return yyyymmdd;
    }

    // Method to check if a file exists
    async fileExists(filePath) {
        const FileExists = fs.existsSync(filePath);
        if (FileExists) {
            console.log(`File exists: ${filePath}`);
        } else {
            console.log(`File does not exist`);
        }
        return FileExists;
    }

    // Method to delete a file
    async deleteFile(filePath) {
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
            console.log(`File deleted: ${filePath}`);
        } else {
            console.log(`File does not exist`);
        }
    }
}

module.exports = CommonAction;  // Use `module.exports` for CommonJS  
