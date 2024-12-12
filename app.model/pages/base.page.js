//Base Page = Use for Common Functionality

class BasePage {
    constructor(page) {
        this.page = page;
    }

    // Method to navigate to a specific URL
    async goto(url) {
        await this.page.goto(url);
    }
}

export default BasePage;
