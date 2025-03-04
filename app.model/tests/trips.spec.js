const { test, expect } = require('@playwright/test');
const CommonAction = require('../pages/common.action.js');
const LoginPage = require('../pages/login.page.js');
const ShipmentsPage = require('../pages/shipments.page.js');
const StopPage = require('../pages/stops.page.js');
const data = require('../data/test-data.json');
const tripData = require('../data/trips-data.json');
const TripPage = require('../pages/trips.page.js');

test.describe("Trips Tests", () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        const action = new CommonAction(page);
        await action.navigateToApp(); // Open the app portal
        await loginPage.login(data.teamOwner.email, data.teamOwner.password); // Log in to the app portal
        await action.fixedMenuBar();
    });

    test('Trip level reassign', async ({ page }) => {
        const stop = new StopPage(page);
        const shipment = new ShipmentsPage(page);
        const trips = new TripPage(page);
        const action = new CommonAction(page);

        //Creation of Stops & Shipments
        await shipment.goToShipmentPage();
        await shipment.creationOfAssignedShipment(
            tripData.shipmentDetails.sourceRef,
            tripData.shipmentDetails.pickup,
            tripData.shipmentDetails.dropOff,
            tripData.tripDetails.teamMemberAssigned,
            tripData.shipmentDetails.customerAuto

        );
        await stop.goToStopPage();
        await stop.creationOfStopAssigned(
            tripData.stopDetails.sourceRef,
            tripData.tripDetails.teamMemberAssigned

        );
        //Reassign Trip
        await trips.goToTripsPage();
        await trips.selectTrip(
            tripData.tripDetails.teamMemberAssigned
        );
        await trips.reassignTrip(
            tripData.tripDetails.teamMemberRessigned
        );
        await action.verifySuccessMessage('Trip was assigned to');

        //Clean up Stops & Shipments
        await stop.stopPageButton.click();
        await stop.selectAll();
        await stop.bulkDelete();
    });


    test('Trip Unassign', async ({ page }) => {
        const stop = new StopPage(page);
        const shipment = new ShipmentsPage(page);
        const trips = new TripPage(page);
        const action = new CommonAction(page);

        //Creation of Stops & Shipments
        await shipment.goToShipmentPage();
        await shipment.creationOfAssignedShipment(
            tripData.shipmentDetails.sourceRef,
            tripData.shipmentDetails.pickup,
            tripData.shipmentDetails.dropOff,
            tripData.tripDetails.teamMemberAssigned,
            tripData.shipmentDetails.customerAuto
        );

        await stop.goToStopPage();
        await stop.creationOfStopAssigned(
            tripData.stopDetails.sourceRef,
            tripData.tripDetails.teamMemberAssigned

        );

        //Unassign Trip
        await trips.goToTripsPage();
        await trips.selectTrip(
            tripData.tripDetails.teamMemberAssigned
        );
        await trips.reassignTrip(
            tripData.tripDetails.teamMemberUnassigned
        );
        await action.verifySuccessMessage('Trip was set to unassigned');

        //Clean up Stops & Shipments
        await stop.stopPageButton.click();
        await stop.selectAll();
        await stop.bulkDelete();
    });

    test('Trip status update', async ({ page }) => {

        const stop = new StopPage(page);
        const shipment = new ShipmentsPage(page);
        const trips = new TripPage(page);
        const action = new CommonAction(page);

        //Creation of Stops & Shipments
        await shipment.goToShipmentPage();
        await shipment.creationOfAssignedShipment(
            tripData.shipmentDetails.sourceRef,
            tripData.shipmentDetails.pickup,
            tripData.shipmentDetails.dropOff,
            tripData.tripDetails.teamMemberAssigned,
            tripData.shipmentDetails.customerAuto
        );

        await stop.goToStopPage();
        await stop.creationOfStopAssigned(
            tripData.stopDetails.sourceRef,
            tripData.tripDetails.teamMemberAssigned
        );

        //Update Trip Status
        await trips.goToTripsPage();
        await trips.selectTrip(
            tripData.tripDetails.teamMemberAssigned
        );
        await trips.changeTripStatus(
            tripData.tripDetails.tripStatus
        );
        await action.verifySuccessMessage('Trip status was changed to');

        //Clean up Stops & Shipments
        await stop.stopPageButton.click();
        await stop.selectAll();
        await stop.bulkDelete();
    });

    test('Trip download labels', async ({ page }) => {

        const stop = new StopPage(page);
        const shipment = new ShipmentsPage(page);
        const trips = new TripPage(page);
        const action = new CommonAction(page);

        //Creation of Stops & Shipments
        await shipment.goToShipmentPage();
        await shipment.creationOfAssignedShipment(
            tripData.shipmentDetails.sourceRef,
            tripData.shipmentDetails.pickup,
            tripData.shipmentDetails.dropOff,
            tripData.tripDetails.teamMemberAssigned,
            tripData.shipmentDetails.customerAuto
        );

        await stop.goToStopPage();
        await stop.creationOfStopAssigned(
            tripData.stopDetails.sourceRef,
            tripData.tripDetails.teamMemberAssigned
        );

        //Select Trip
        await trips.goToTripsPage();
        await trips.selectTrip(
            tripData.tripDetails.teamMemberAssigned
        );

        //Download Label
        const page1Promise = action.waitForPopup(); // Set up the listener for the popup event
        await trips.downloadLabel(); // Trigger the popup (new tab)
        const page1 = await action.getNewTabReference(page1Promise); // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log("Popup opened:", page1.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page1, 'blob:https://app-test.locate2u.com/');  // Verify correct URL in the new tab

        //Clean up Stops & Shipments
        await stop.stopPageButton.click();
        await stop.selectAll();
        await stop.bulkDelete();
    });

    test('Create Run Schedule', async ({ page }) => {

        const stop = new StopPage(page);
        const shipment = new ShipmentsPage(page);
        const trips = new TripPage(page);
        const action = new CommonAction(page);

        //Creation of Stops & Shipments
        await shipment.goToShipmentPage();
        await shipment.creationOfAssignedShipment(
            tripData.shipmentDetails.sourceRef,
            tripData.shipmentDetails.pickup,
            tripData.shipmentDetails.dropOff,
            tripData.tripDetails.teamMemberAssigned,
            tripData.shipmentDetails.customerAuto
        );

        await stop.goToStopPage();
        await stop.creationOfStopAssigned(
            tripData.stopDetails.sourceRef,
            tripData.tripDetails.teamMemberAssigned
        );

        //Select Trip
        await trips.goToTripsPage();
        await trips.selectTrip(
            tripData.tripDetails.teamMemberAssigned
        );

        //Create Run Sched
        await trips.createRunSched(
            tripData.tripDetails.runSched
        );

        await action.verifySuccessMessage('Successfully created a run');

        //Clean up Stops & Shipments
        await stop.stopPageButton.click();
        await stop.selectAll();
        await stop.bulkDelete();
    });

    test('Lock Trip', async ({ page }) => {

        const stop = new StopPage(page);
        const shipment = new ShipmentsPage(page);
        const trips = new TripPage(page);
        const action = new CommonAction(page);

        //Creation of Stops & Shipments
        await shipment.goToShipmentPage();
        await shipment.creationOfAssignedShipment(
            tripData.shipmentDetails.sourceRef,
            tripData.shipmentDetails.pickup,
            tripData.shipmentDetails.dropOff,
            tripData.tripDetails.teamMemberAssigned,
            tripData.shipmentDetails.customerAuto
        );

        await stop.goToStopPage();
        await stop.creationOfStopAssigned(
            tripData.stopDetails.sourceRef,
            tripData.tripDetails.teamMemberAssigned
        );

        //Select Trip
        await trips.goToTripsPage();
        await trips.selectTrip(
            tripData.tripDetails.teamMemberAssigned
        );

        //Lock Trip
        await trips.lockTrip();
        await action.verifySuccessMessage('Successfully locked trip.');

        //Clean up Stops & Shipments
        await stop.stopPageButton.click();
        await stop.selectAll();
        await stop.bulkDelete();
    });

    test('Unlock Trip', async ({ page }) => {

        const stop = new StopPage(page);
        const shipment = new ShipmentsPage(page);
        const trips = new TripPage(page);
        const action = new CommonAction(page);

        //Creation of Stops & Shipments
        await shipment.goToShipmentPage();
        await shipment.creationOfAssignedShipment(
            tripData.shipmentDetails.sourceRef,
            tripData.shipmentDetails.pickup,
            tripData.shipmentDetails.dropOff,
            tripData.tripDetails.teamMemberAssigned,
            tripData.shipmentDetails.customerAuto
        );

        await stop.goToStopPage();
        await stop.creationOfStopAssigned(
            tripData.stopDetails.sourceRef,
            tripData.tripDetails.teamMemberAssigned
        );

        //Select Trip
        await trips.goToTripsPage();
        await trips.selectTrip(
            tripData.tripDetails.teamMemberAssigned
        );

        //Lock Trip
        await trips.lockTrip();
        await action.verifySuccessMessage('Successfully locked trip.');

        //Unlock Trip
        await trips.unlockTrip();
        await action.verifySuccessMessage('Successfully unlocked trip.');

        //Clean up Stops & Shipments
        await stop.stopPageButton.click();
        await stop.selectAll();
        await stop.bulkDelete();
    });

    test('Single Trip Export', async ({ page }) => {

        const stop = new StopPage(page);
        const shipment = new ShipmentsPage(page);
        const trips = new TripPage(page);
        const action = new CommonAction(page);
        const filePath = data.downloadStopsPath;

        //Creation of Stops & Shipments
        await shipment.goToShipmentPage();
        await shipment.creationOfAssignedShipment(
            tripData.shipmentDetails.sourceRef,
            tripData.shipmentDetails.pickup,
            tripData.shipmentDetails.dropOff,
            tripData.tripDetails.teamMemberAssigned,
            tripData.shipmentDetails.customerAuto
        );

        await stop.goToStopPage();
        await stop.creationOfStopAssigned(
            tripData.stopDetails.sourceRef,
            tripData.tripDetails.teamMemberAssigned
        );

        //Select Trip
        await trips.goToTripsPage();
        await trips.selectTrip(
            tripData.tripDetails.teamMemberAssigned
        );

        //Export Single Trip
        await trips.singleTripExport(filePath);

        // Verify the file exists after export
        await action.fileExists(filePath);

        // Clean up by deleting the file after verification
        await action.deleteFile(filePath);

        //Clean up Stops & Shipments
        await stop.stopPageButton.click();
        await stop.selectAll();
        await stop.bulkDelete();
    });

    test('Bulk Trip Export', async ({ page }) => {

        const stop = new StopPage(page);
        const shipment = new ShipmentsPage(page);
        const trips = new TripPage(page);
        const action = new CommonAction(page);
        const filePath = data.downloadStopsPath;

        //Creation of Stops & Shipments
        await shipment.goToShipmentPage();
        await shipment.creationOfAssignedShipment(
            tripData.shipmentDetails.sourceRef,
            tripData.shipmentDetails.pickup,
            tripData.shipmentDetails.dropOff,
            tripData.tripDetails.teamMemberAssigned,
            tripData.shipmentDetails.customerAuto
        );

        await stop.goToStopPage();
        await stop.creationOfStopAssigned(
            tripData.stopDetails.sourceRef,
            tripData.tripDetails.teamMemberAssigned
        );

        //Select Trip
        await trips.goToTripsPage();

        //Export Bulk Trip
        await trips.bulkTripExport(filePath);

        // Verify the file exists after export
        await action.fileExists(filePath);

        // Clean up by deleting the file after verification
        await action.deleteFile(filePath);

        //Clean up Stops & Shipments
        await stop.stopPageButton.click();
        await stop.selectAll();
        await stop.bulkDelete();
    });

    test.only('Viewing of Stops in Map', async ({ page }) => {

        const stop = new StopPage(page);
        const shipment = new ShipmentsPage(page);
        const trips = new TripPage(page);
        const action = new CommonAction(page);

        //Creation of Stops & Shipments
        await shipment.goToShipmentPage();
        await shipment.creationOfAssignedShipment(
            tripData.shipmentDetails.sourceRef,
            tripData.shipmentDetails.pickup,
            tripData.shipmentDetails.dropOff,
            tripData.tripDetails.teamMemberAssigned,
            tripData.shipmentDetails.customerAuto
        );

        await stop.goToStopPage();
        await stop.creationOfStopAssigned(
            tripData.stopDetails.sourceRef,
            tripData.tripDetails.teamMemberAssigned
        );

        //Select Trip
        await trips.goToTripsPage();
        await trips.selectTrip(
            tripData.tripDetails.teamMemberAssigned
        );

        //View Stops in Map
        const page1Promise = trips.page.waitForEvent('popup');
        await trips.viewStopsInMap();
        const page1 = await action.getNewTabReference(page1Promise);

        // Verify that the new tab is the correct page
        console.log("Popup opened:", page1.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page1, 'https://app-test.locate2u.com/trips/routes/');  // Verify correct URL in the new tab

        //Clean up Stops & Shipments
        await stop.stopPageButton.click();
        await stop.selectAll();
        await stop.bulkDelete();
    });

});