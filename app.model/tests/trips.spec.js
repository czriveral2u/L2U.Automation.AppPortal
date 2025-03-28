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

    test('Edit Trip', async ({ page }) => {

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

        await trips.goToTripsPage();
        await trips.selectTrip(
            tripData.tripDetails.teamMemberAssigned
        );

        await trips.editTrip(
            tripData.tripDetails.startAddress,
            tripData.tripDetails.endAddress,
            tripData.tripDetails.customerAuto,
            tripData.tripDetails.servicePackage,
            tripData.tripDetails.startTime,
            tripData.tripDetails.endTime,
        )

        await action.verifySuccessMessage('Successfully updated the trip.');

        //Clean up Stops & Shipments
        await stop.stopPageButton.click();
        await stop.selectAll();
        await stop.bulkDelete();
    });

    test('Refresh Trip List', async ({ page }) => {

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


        await trips.goToTripsPage();
        await trips.selectTrip(
            tripData.tripDetails.teamMemberAssigned
        );



        //Refresh List
        await trips.refreshList();

        //Clean up Stops & Shipments
        await stop.stopPageButton.click();
        await stop.selectAll();
        await stop.bulkDelete();
    });

    test('Removing Stop from a Trip', async ({ page }) => {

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


        await trips.goToTripsPage();
        await trips.selectTrip(
            tripData.tripDetails.teamMemberAssigned
        );

        //Remove a Stop from a trip
        await trips.removeStopfromTrip();
        await action.verifySuccessMessage('Stop has been removed from the trip');

        //Clean up Stops & Shipments
        await stop.stopPageButton.click();
        await stop.selectAll();
        await stop.bulkDelete();
    });

    test('Reassigning of Driver', async ({ page }) => {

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


        await trips.goToTripsPage();
        await trips.selectTrip(
            tripData.tripDetails.teamMemberAssigned
        );

        //Reassign Stop Driver
        await trips.reassignDriver(
            tripData.tripDetails.teamMemberRessigned
        );

        await action.verifySuccessMessage('Stop was assigned to');

        //Clean up Stops & Shipments
        await stop.stopPageButton.click();
        await stop.selectAll();
        await stop.bulkDelete();
    });

    test('Update Stop Status', async ({ page }) => {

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

        await trips.goToTripsPage();
        await trips.selectTrip(
            tripData.tripDetails.teamMemberAssigned
        );

        //Update Stop Status
        await trips.updateStopStatus(
            tripData.tripDetails.newStatus
        );

        //Clean up Stops & Shipments
        await stop.stopPageButton.click();
        await stop.selectAll();
        await stop.bulkDelete();
    });

    test('Trip Level Rescheduling', async ({ page }) => {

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

        await trips.goToTripsPage();
        await trips.selectTrip(
            tripData.tripDetails.teamMemberAssigned
        );

        //Reschedule Trip
        await trips.rescheduleTrip();
        let futureDate = await action.getFutureDate(); //get future date
        await stop.selectDate(futureDate.toString()); //select date  
        await trips.updateButton.click();

        await action.verifySuccessMessage('Successfully updated trip');
        //Currently displayed as "Cannot reassign trip with the same trip details." (existing bug to fix)

        //Clean up Stops & Shipments
        await stop.stopPageButton.click();
        await stop.selectAll();
        await stop.bulkDelete();
    });

    test('Current Date ETA Validation', async ({ page, browser }) => {
        const stop = new StopPage(page);
        const shipment = new ShipmentsPage(page);
        const trips = new TripPage(page);
        const action = new CommonAction(page);

        // Creation of Stops & Shipments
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

        await trips.goToTripsPage();
        await trips.selectTrip(tripData.tripDetails.teamMemberAssigned);

        await trips.selectSourceReferenceView();

        // Select and verify the 1st Source Reference
        const page1Promise = page.waitForEvent('popup'); // Set up the listener for the popup event
        await trips.clickSourceReference(tripData.stopDetails.sourceRef, 0); // Trigger the popup (new tab)
        const page1 = await page1Promise; // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log('Popup opened:', page1.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page1, '/stops/details/'); // Verify correct URL in the new tab
        console.log('Interacting with the new tab:', page1.url());

        // Verify ETA display on the new tab
        console.log('Verifying ETA display on the new tab...');
        await trips.verifyETAdisplay(page1); // Pass page1 to ensure the method works on the new tab

        // Optionally switch back to the original tab if needed
        await page.bringToFront(); // Switch back to original page

        const page2Promise = page.waitForEvent('popup'); // Set up the listener for the popup event
        await trips.clickSourceReference(tripData.shipmentDetails.sourceRef, 1); // Trigger the popup (new tab)
        const page2 = await page2Promise; // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log('Popup opened:', page2.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page2, '/stops/details/'); // Verify correct URL in the new tab
        console.log('Interacting with the new tab:', page2.url());

        // Verify ETA display on the new tab
        console.log('Verifying ETA display on the new tab...');
        await trips.verifyETAdisplay(page2); // Pass page2 to ensure the method works on the new tab

        // Optionally switch back to the original tab if needed
        await page.bringToFront(); // Switch back to original page

        const page3Promise = page.waitForEvent('popup'); // Set up the listener for the popup event
        await trips.clickSourceReference(tripData.shipmentDetails.sourceRef, 2); // Trigger the popup (new tab)
        const page3 = await page3Promise; // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log('Popup opened:', page3.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page3, '/stops/details/'); // Verify correct URL in the new tab
        console.log('Interacting with the new tab:', page3.url());

        // Verify ETA display on the new tab
        console.log('Verifying ETA display on the new tab...');
        await trips.verifyETAdisplay(page3); // Pass page3 to ensure the method works on the new tab

        await page.bringToFront(); // Switch back to original page

        //Clean up Stops & Shipments
        await stop.stopPageButton.click();
        await stop.selectAll();
        await stop.bulkDelete();
    });

    test('Future Date ETA Validation', async ({ page, browser }) => {
        const stop = new StopPage(page);
        const shipment = new ShipmentsPage(page);
        const trips = new TripPage(page);
        const action = new CommonAction(page);

        // Creation of Future Shipment
        await shipment.goToShipmentPage();
        await shipment.creationOfAssignedShipmentFutureDate(
            tripData.shipmentDetails.sourceRef,
            tripData.shipmentDetails.pickup,
            tripData.shipmentDetails.dropOff,
            tripData.tripDetails.teamMemberAssigned,
            tripData.shipmentDetails.customerAuto
        );

        // Creation of Future Stop
        await stop.goToStopPage();
        await stop.creationOfStopAssignedFutureDate(
            tripData.stopDetails.sourceRef,
            tripData.tripDetails.teamMemberAssigned,
            tripData.tripDetails.customerAuto
        );


        await trips.goToTripsPage();
        await trips.selectFutureDate();
        await trips.selectTrip(tripData.tripDetails.teamMemberAssigned);

        await trips.selectSourceReferenceView();

        // Select and verify the 1st Source Reference
        const page1Promise = page.waitForEvent('popup'); // Set up the listener for the popup event
        await trips.clickSourceReference(tripData.stopDetails.sourceRef, 0); // Trigger the popup (new tab)
        const page1 = await page1Promise; // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log('Popup opened:', page1.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page1, '/stops/details/'); // Verify correct URL in the new tab
        console.log('Interacting with the new tab:', page1.url());

        // Verify ETA display on the new tab
        console.log('Verifying ETA display on the new tab...');
        await trips.verifyETAdisplay(page1); // Pass page1 to ensure the method works on the new tab

        // Optionally switch back to the original tab if needed
        await page.bringToFront(); // Switch back to original page

        const page2Promise = page.waitForEvent('popup'); // Set up the listener for the popup event
        await trips.clickSourceReference(tripData.shipmentDetails.sourceRef, 1); // Trigger the popup (new tab)
        const page2 = await page2Promise; // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log('Popup opened:', page2.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page2, '/stops/details/'); // Verify correct URL in the new tab
        console.log('Interacting with the new tab:', page2.url());

        // Verify ETA display on the new tab
        console.log('Verifying ETA display on the new tab...');
        await trips.verifyETAdisplay(page2); // Pass page2 to ensure the method works on the new tab

        // Optionally switch back to the original tab if needed
        await page.bringToFront(); // Switch back to original page

        const page3Promise = page.waitForEvent('popup'); // Set up the listener for the popup event
        await trips.clickSourceReference(tripData.shipmentDetails.sourceRef, 2); // Trigger the popup (new tab)
        const page3 = await page3Promise; // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log('Popup opened:', page3.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page3, '/stops/details/'); // Verify correct URL in the new tab
        console.log('Interacting with the new tab:', page3.url());

        // Verify ETA display on the new tab
        console.log('Verifying ETA display on the new tab...');
        await trips.verifyETAdisplay(page3); // Pass page3 to ensure the method works on the new tab

        await page.bringToFront(); // Switch back to original page

        //Clean up Stops & Shipments
        await stop.stopPageButton.click();
        await stop.selectAll();
        await stop.bulkDelete();
    });

    test('Past Date Arrival Time Validation', async ({ page, browser }) => {
        const stop = new StopPage(page);
        const shipment = new ShipmentsPage(page);
        const trips = new TripPage(page);
        const action = new CommonAction(page);

        // Creation of Past Dated Shipment
        await shipment.goToShipmentPage();
        await shipment.creationOfAssignedShipmentPastDate(
            tripData.shipmentDetails.sourceRef,
            tripData.shipmentDetails.pickup,
            tripData.shipmentDetails.dropOff,
            tripData.tripDetails.teamMemberAssigned,
            tripData.shipmentDetails.customerAuto
        );

        // Creation of Past Dated Stop
        await stop.goToStopPage();
        await stop.creationOfStopAssignedPastDate(
            tripData.stopDetails.sourceRef,
            tripData.tripDetails.teamMemberAssigned,
            tripData.tripDetails.customerAuto
        );

        await trips.goToTripsPage();
        await trips.selectPastDate();
        await trips.selectTrip(tripData.tripDetails.teamMemberAssigned);

        await trips.selectSourceReferenceView();

        // Select and verify the 1st Source Reference
        const page1Promise = page.waitForEvent('popup'); // Set up the listener for the popup event
        await trips.clickSourceReference(tripData.stopDetails.sourceRef, 0); // Trigger the popup (new tab)
        const page1 = await page1Promise; // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log('Popup opened:', page1.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page1, '/stops/details/'); // Verify correct URL in the new tab
        console.log('Interacting with the new tab:', page1.url());

        // Verify ETA display on the new tab
        console.log('Verifying Actual Arrival Time display on the new tab...');
        await trips.verifyArrivalTimedisplay(page1); // Pass page1 to ensure the method works on the new tab

        // Optionally switch back to the original tab if needed
        await page.bringToFront(); // Switch back to original page

        const page2Promise = page.waitForEvent('popup'); // Set up the listener for the popup event
        await trips.clickSourceReference(tripData.shipmentDetails.sourceRef, 1); // Trigger the popup (new tab)
        const page2 = await page2Promise; // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log('Popup opened:', page2.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page2, '/stops/details/'); // Verify correct URL in the new tab
        console.log('Interacting with the new tab:', page2.url());

        // Verify ETA display on the new tab
        console.log('Verifying Actual Arrival Time display on the new tab...');
        await trips.verifyArrivalTimedisplay(page2); // Pass page2 to ensure the method works on the new tab

        // Optionally switch back to the original tab if needed
        await page.bringToFront(); // Switch back to original page

        const page3Promise = page.waitForEvent('popup'); // Set up the listener for the popup event
        await trips.clickSourceReference(tripData.shipmentDetails.sourceRef, 2); // Trigger the popup (new tab)
        const page3 = await page3Promise; // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log('Popup opened:', page3.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page3, '/stops/details/'); // Verify correct URL in the new tab
        console.log('Interacting with the new tab:', page3.url());

        // Verify ETA display on the new tab
        console.log('Verifying Actual Arrival Time display on the new tab...');
        await trips.verifyArrivalTimedisplay(page3); // Pass page3 to ensure the method works on the new tab

        await page.bringToFront(); // Switch back to original page

    });

    test('Reordering of Stops and Shipments', async ({ page }) => {
        const stop = new StopPage(page);
        const shipment = new ShipmentsPage(page);
        const trips = new TripPage(page);
        const action = new CommonAction(page);

        // Creation of Stops & Shipments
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

        await trips.goToTripsPage();
        await trips.selectTrip(tripData.tripDetails.teamMemberAssigned);

        await trips.dragStops(1, 2); // Moving stop from index 1 to index 3

        await action.verifySuccessMessage('Successfully reordered stops.');

        await page.bringToFront(); // Switch back to original page

        // Clean up Stops & Shipments
        await stop.stopPageButton.click();
        await stop.selectAll();
        await stop.bulkDelete();
    });





});