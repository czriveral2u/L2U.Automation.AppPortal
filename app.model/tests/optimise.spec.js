const { test, expect } = require('@playwright/test');
const CommonAction = require('../pages/common.action.js');
const LoginPage = require('../pages/login.page.js');
const OptimisePage = require('../pages/optimise.page.js');
const StopsPage = require('../pages/stops.page.js');

const data = require('../data/test-data.json');
const optimiseData = require('../data/optimise-data.json');
const stopData = require('../data/stops-data.json');

test.describe("Optimise Stops Tests", () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        const action = new CommonAction(page);

        await action.navigateToApp();
        await loginPage.login(data.teamOwner.email, data.teamOwner.password);
        await action.fixedMenuBar();
    });

    test('Optimise Stops with capacity enabled (mix of Stops and Shipments)', async ({ page }) => {
        const optimise = new OptimisePage(page);
        const action = new CommonAction(page);

        await optimise.goToOptimisePage();
        await optimise.selectCurrentDate();
        await optimise.optimiseWithCapacityEnabled();
        await action.verifySuccessMessage('Optimisation complete');
    });

    test('Optimise Stops without capacity enabled (mix of Stops and Shipments)', async ({ page }) => {
        const optimise = new OptimisePage(page);
        const action = new CommonAction(page);

        await optimise.goToOptimisePage();
        await optimise.selectCurrentDate();
        await optimise.optimiseWithCapacityDisabled();
        await action.verifySuccessMessage('Optimisation complete');
    });

    test('Exporting of Optimised trips', async ({ page }) => {
        const optimise = new OptimisePage(page);
        const action = new CommonAction(page);

        await optimise.goToOptimisePage();
        await optimise.selectCurrentDate();
        await optimise.selectAll();
        await optimise.optimiseStops();
        await optimise.exportOptimisedTrips(optimiseData.downloadPaths.exportedTrips);
        await action.fileExists(optimiseData.downloadPaths.exportedTrips);
        await action.deleteFile(optimiseData.downloadPaths.exportedTrips);
    });

    test('Optimise stops save model for later', async ({ page }) => {
        const optimise = new OptimisePage(page);
        const action = new CommonAction(page);

        await optimise.goToOptimisePage();
        await optimise.selectCurrentDate();
        await optimise.selectAll();
        await optimise.optimiseStops();
        await optimise.saveModelForLater(optimiseData.optimiseDetails.modelName);
        await action.verifySuccessMessage('Model saved successfully');
    });

    test('Optimise stops load saved model', async ({ page }) => {
        const optimise = new OptimisePage(page);
        const action = new CommonAction(page);

        await optimise.goToOptimisePage();
        await optimise.loadSavedModel(optimiseData.optimiseDetails.modelName);
        await action.verifySuccessMessage('Model loaded successfully');
    });

    test('Optimise Stops using Old Optimise', async ({ page }) => {
        const optimise = new OptimisePage(page);
        const action = new CommonAction(page);

        await optimise.goToOptimisePage();
        await optimise.selectCurrentDate();
        await optimise.optimiseUsingOldOptimise();
        await action.verifySuccessMessage('Optimisation complete');
    });

    test('Optimise Stops using New Optimise', async ({ page }) => {
        const optimise = new OptimisePage(page);
        const action = new CommonAction(page);

        await optimise.goToOptimisePage();
        await optimise.selectFutureDate(1);
        await optimise.optimiseUsingNewOptimise();
        await action.verifySuccessMessage('Optimisation complete');
    });
});
