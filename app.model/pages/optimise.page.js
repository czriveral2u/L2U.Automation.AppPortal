const { expect } = require("@playwright/test");

class OptimisePage {
    constructor(page) {
        this.page = page;

        this.optimisePageButton = page.getByRole('link', { name: 'local_shipping Optimise Stops' });
        this.optimiseButton = page.getByRole('button', { name: 'Optimise' });
        this.exportButton = page.getByRole('button', { name: 'get_app' });
        this.saveModelButton = page.getByRole('button', { name: 'Save Model' });
        this.loadModelButton = page.getByRole('button', { name: 'Load Model' });
        this.confirmButton = page.getByRole('button', { name: 'Confirm' });
        this.applyButton = page.getByRole('button', { name: 'Apply' });

        this.capacityToggle = page.getByTestId('capacity-toggle');
        this.oldOptimiseToggle = page.getByTestId('old-optimise-toggle');
        this.newOptimiseToggle = page.getByTestId('new-optimise-toggle');

        this.modelNameField = page.getByLabel('Model Name');
        this.selectModelDropdown = page.getByTestId('select-model');

        this.dateFilter = page.getByTestId('optimise-date');
        this.teamMemberFilter = page.getByTestId('team-member-filter');
        this.warehouseFilter = page.getByTestId('warehouse-filter');

        this.selectAllCheckbox = page.locator('.md-table-head-label > .md-checkbox > .md-checkbox-container');
    }

    async goToOptimisePage() {
        await this.optimisePageButton.click();
        await this.page.waitForTimeout(2000);
    }

    async enableCapacity() {
        const isChecked = await this.capacityToggle.isChecked();
        if (!isChecked) {
            await this.capacityToggle.click();
        }
        await this.page.waitForTimeout(500);
    }

    async disableCapacity() {
        const isChecked = await this.capacityToggle.isChecked();
        if (isChecked) {
            await this.capacityToggle.click();
        }
        await this.page.waitForTimeout(500);
    }

    async selectStopsForOptimisation(stopValues) {
        for (const value of stopValues) {
            await this.page.getByRole('row', { name: value }).locator('.md-checkbox-container').click();
        }
    }

    async selectAll() {
        await this.selectAllCheckbox.click();
    }

    async optimiseStops() {
        await this.optimiseButton.click();
        await this.page.waitForTimeout(5000);
    }

    async exportOptimisedTrips(filePath) {
        const downloadPromise = this.page.waitForEvent('download');
        await this.exportButton.click();
        const download = await downloadPromise;
        await download.saveAs(filePath);
    }

    async saveModelForLater(modelName) {
        await this.saveModelButton.click();
        await this.modelNameField.fill(modelName);
        await this.confirmButton.click();
        await this.page.waitForTimeout(2000);
    }

    async loadSavedModel(modelName) {
        await this.loadModelButton.click();
        await this.selectModelDropdown.click();
        await this.page.getByRole('option', { name: modelName }).click();
        await this.applyButton.click();
        await this.page.waitForTimeout(2000);
    }

    async useOldOptimise() {
        await this.oldOptimiseToggle.click();
        await this.page.waitForTimeout(500);
    }

    async useNewOptimise() {
        await this.newOptimiseToggle.click();
        await this.page.waitForTimeout(500);
    }

    async selectDate(date) {
        await this.dateFilter.fill(date);
        await this.page.waitForTimeout(1000);
    }

    async selectCurrentDate() {
        const today = new Date();
        const formattedDate = today.toISOString().split('T')[0];
        await this.dateFilter.fill(formattedDate);
        await this.page.waitForTimeout(1000);
    }

    async selectFutureDate(daysAhead = 1) {
        const futureDate = new Date();
        futureDate.setDate(futureDate.getDate() + daysAhead);
        const formattedDate = futureDate.toISOString().split('T')[0];
        await this.dateFilter.fill(formattedDate);
        await this.page.waitForTimeout(1000);
    }

    async filterByTeamMember(teamMember) {
        await this.teamMemberFilter.click();
        await this.page.getByRole('option', { name: teamMember }).click();
        await this.page.waitForTimeout(1000);
    }

    async filterByWarehouse(warehouse) {
        await this.warehouseFilter.click();
        await this.page.getByRole('option', { name: warehouse }).click();
        await this.page.waitForTimeout(1000);
    }

    async optimiseWithCapacityEnabled() {
        await this.enableCapacity();
        await this.selectAll();
        await this.optimiseStops();
    }

    async optimiseWithCapacityDisabled() {
        await this.disableCapacity();
        await this.selectAll();
        await this.optimiseStops();
    }

    async optimiseUsingOldOptimise() {
        await this.useOldOptimise();
        await this.selectAll();
        await this.optimiseStops();
    }

    async optimiseUsingNewOptimise() {
        await this.useNewOptimise();
        await this.selectAll();
        await this.optimiseStops();
    }
}

module.exports = OptimisePage;
