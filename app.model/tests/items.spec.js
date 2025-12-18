const { test, expect } = require('@playwright/test');
const CommonAction = require('../pages/common.action.js');
const LoginPage = require('../pages/login.page.js');
const ItemsPage = require('../pages/items.page.js');

const data = require('../data/test-data.json');
const itemsData = require('../data/items-data.json');

test.describe("Items Tests", () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        const action = new CommonAction(page);

        await action.navigateToApp();
        await loginPage.login(data.teamOwner.email, data.teamOwner.password);
        await action.fixedMenuBar();
    });

    test('Import of stops associated to items', async ({ page }) => {
        const items = new ItemsPage(page);
        const action = new CommonAction(page);

        await items.goToItemsPage();
        await items.importStopsWithItems(itemsData.uploadPaths.stopsWithItems);
        await action.verifySuccessMessage('Import successful');
    });

    test('Import of shipment associated to items', async ({ page }) => {
        const items = new ItemsPage(page);
        const action = new CommonAction(page);

        await items.goToItemsPage();
        await items.importShipmentsWithItems(itemsData.uploadPaths.shipmentsWithItems);
        await action.verifySuccessMessage('Import successful');
    });

    test('Updating of Barcode', async ({ page }) => {
        const items = new ItemsPage(page);
        const action = new CommonAction(page);

        await items.goToItemsPage();
        await items.updateItemBarcode(itemsData.itemDetails.barcode, itemsData.itemDetails.newBarcode);
        await action.verifySuccessMessage('Item updated successfully');

        await items.updateItemBarcode(itemsData.itemDetails.newBarcode, itemsData.itemDetails.barcode);
    });

    test('Updating of Description', async ({ page }) => {
        const items = new ItemsPage(page);
        const action = new CommonAction(page);

        await items.goToItemsPage();
        await items.updateItemDescription(itemsData.itemDetails.barcode, itemsData.itemDetails.newDescription);
        await action.verifySuccessMessage('Item updated successfully');

        await items.updateItemDescription(itemsData.itemDetails.barcode, itemsData.itemDetails.description);
    });

    test('Deletion of items', async ({ page }) => {
        const items = new ItemsPage(page);
        const action = new CommonAction(page);

        await items.goToItemsPage();
        await items.deleteItem(itemsData.itemDetails.barcode);
        await action.verifySuccessMessage('Item deleted successfully');
    });

    test('Unlinking of items', async ({ page }) => {
        const items = new ItemsPage(page);
        const action = new CommonAction(page);

        await items.goToItemsPage();
        await items.unlinkItem(itemsData.itemDetails.barcode);
        await action.verifySuccessMessage('Item unlinked successfully');
    });

    test('Changing of Item status', async ({ page }) => {
        const items = new ItemsPage(page);
        const action = new CommonAction(page);

        await items.goToItemsPage();
        await items.changeItemStatus(itemsData.itemDetails.barcode, itemsData.filters.statusScanned);
        await action.verifySuccessMessage('Status updated');
    });

    test('Viewing of Item details page', async ({ page }) => {
        const items = new ItemsPage(page);
        const action = new CommonAction(page);

        await items.goToItemsPage();
        await items.viewItemDetails(itemsData.itemDetails.barcode);
        await action.checkHeadingExistence('Item Details');
    });

    test('Filter by Location', async ({ page }) => {
        const items = new ItemsPage(page);

        await items.goToItemsPage();
        await items.filterByLocation(itemsData.filters.locationWarehouse);
    });

    test('Filter by Status', async ({ page }) => {
        const items = new ItemsPage(page);

        await items.goToItemsPage();
        await items.filterByStatus(itemsData.filters.statusPending);
    });

    test('Filter by Scanned Date', async ({ page }) => {
        const items = new ItemsPage(page);
        const action = new CommonAction(page);

        const currentDate = await action.getCurrentDate();
        await items.goToItemsPage();
        await items.filterByScannedDate(currentDate);
    });

    test('Filter by Warehouse', async ({ page }) => {
        const items = new ItemsPage(page);

        await items.goToItemsPage();
        await items.filterByWarehouse('Test Warehouse');
    });

    test('Search item', async ({ page }) => {
        const items = new ItemsPage(page);

        await items.goToItemsPage();
        await items.searchItem(itemsData.itemDetails.barcode);
    });

    test('Exporting of items', async ({ page }) => {
        const items = new ItemsPage(page);
        const action = new CommonAction(page);

        await items.goToItemsPage();
        await items.exportItems(itemsData.downloadPaths.exportedItems);
        await action.fileExists(itemsData.downloadPaths.exportedItems);
        await action.deleteFile(itemsData.downloadPaths.exportedItems);
    });
});
