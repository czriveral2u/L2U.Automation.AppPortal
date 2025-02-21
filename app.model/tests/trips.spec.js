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
            tripData.shipmentDetails.shipmentMember
        );
        await stop.goToStopPage();
        await stop.creationOfStopAssigned(
            tripData.stopDetails.sourceRef,
            tripData.stopDetails.stopMember

        );
        //Reassign Trip
        await trips.goToTripsPage();
        await trips.selectTrip();
        await trips.reassignTrip(
            tripData.stopDetails.stopMember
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
            tripData.shipmentDetails.shipmentMember
        );

        await stop.goToStopPage();
        await stop.creationOfStopAssigned(
            tripData.stopDetails.sourceRef,
            tripData.stopDetails.stopMember

        );

        //Unassign Trip
        await trips.goToTripsPage();
        await trips.selectTrip();
        await trips.reassignTrip(
            tripData.tripDetails.teamMemberAssigned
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
            tripData.shipmentDetails.shipmentMember
        );

        await stop.goToStopPage();
        await stop.creationOfStopAssigned(
            tripData.stopDetails.sourceRef,
            tripData.stopDetails.stopMember
        );

        //Update Trip Status
        await trips.goToTripsPage();
        await trips.selectTrip();
        await trips.changeTripStatus();
        await action.verifySuccessMessage('Trip status was changed to');

        //Clean up Stops & Shipments
        await stop.stopPageButton.click();
        await stop.selectAll();
        await stop.bulkDelete();
    });
});