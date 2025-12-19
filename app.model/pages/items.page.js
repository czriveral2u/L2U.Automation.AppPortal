const { expect } = require("@playwright/test");

class ItemsPage {
    constructor(page) {
        this.page = page;

        this.itemsPageButton = page.getByRole('link', { name: 'inventory Items' });
        this.addItemButton = page.locator('button[title="Add item details"]');
        this.exportButton = page.locator('button[title="Export Items"]');
        this.confirmButton = page.getByRole('button', { name: 'Confirm' });
        this.updateButton = page.getByRole('button', { name: 'Update' });
        this.searchButton = page.getByRole('button', { name: 'search' });

        this.selectAllCheckbox = page.locator('.md-table-head-label > .md-checkbox > .md-checkbox-container');
        
        this.locationFilter = page.getByTestId('location-filter');
        this.statusFilter = page.getByTestId('status-filter');
        this.scannedDateFilter = page.getByTestId('scanned-date');
        this.warehouseFilter = page.getByTestId('warehouse-filter');
        this.searchField = page.getByPlaceholder('Search');

        this.barcodeField = page.getByLabel('Barcode');
        this.descriptionField = page.getByLabel('Description');
        this.uploadButton = page.getByTestId('upload-file');

        this.changeStatusDropdown = page.getByTestId('item-status');
    }

    async goToItemsPage() {
        await this.itemsPageButton.click();
        await this.page.waitForTimeout(2000);
    }

    async addItem() {
        await this.addItemButton.click();
        await this.page.waitForTimeout(2000);
    }

    async updateItemBarcode(itemValue, newBarcode) {
        await this.page.getByRole('row', { name: itemValue }).locator('button[title="Edit item details"]').click();
        await this.barcodeField.clear();
        await this.barcodeField.fill(newBarcode);
        await this.updateButton.click();
        await this.page.waitForTimeout(2000);
    }

    async updateItemDescription(itemValue, newDescription) {
        await this.page.getByRole('row', { name: itemValue }).locator('button[title="Edit item details"]').click();
        await this.descriptionField.clear();
        await this.descriptionField.fill(newDescription);
        await this.updateButton.click();
        await this.page.waitForTimeout(2000);
    }

    async deleteItem(value) {
        await this.page.getByRole('row', { name: value }).locator('button[title="Delete item"]').click();
        await this.confirmButton.click();
        await this.page.waitForTimeout(1000);
    }

    async changeItemStatus(itemValue, status) {
        await this.page.getByRole('row', { name: itemValue }).getByTestId('item-status').click();
        await this.page.getByRole('option', { name: status }).click();
        await this.page.waitForTimeout(1000);
    }

    async viewItemDetails(value) {
        await this.page.getByRole('row', { name: value }).click();
        await this.page.waitForTimeout(2000);
    }

    async filterByLocation(location) {
        await this.locationFilter.click();
        await this.page.getByRole('option', { name: location }).click();
        await this.page.waitForTimeout(1000);
    }

    async filterByStatus(status) {
        await this.statusFilter.click();
        await this.page.getByRole('option', { name: status }).click();
        await this.page.waitForTimeout(1000);
    }

    async filterByScannedDate(date) {
        await this.scannedDateFilter.fill(date);
        await this.searchButton.click();
        await this.page.waitForTimeout(1000);
    }

    async filterByWarehouse(warehouse) {
        await this.warehouseFilter.click();
        await this.page.getByRole('option', { name: warehouse }).click();
        await this.page.waitForTimeout(1000);
    }

    async searchItem(value) {
        await this.searchField.click();
        await this.searchField.fill(value);
        await this.searchButton.click();
        await this.page.waitForTimeout(1000);
    }

    async exportItems(filePath) {
        const downloadPromise = this.page.waitForEvent('download');
        await this.exportButton.click();
        const download = await downloadPromise;
        await download.saveAs(filePath);
    }

    async selectItem(value) {
        await this.page.getByRole('row', { name: value }).locator('.md-checkbox-container').click();
    }

    async selectAll() {
        await this.selectAllCheckbox.click();
    }
}

module.exports = ItemsPage;
