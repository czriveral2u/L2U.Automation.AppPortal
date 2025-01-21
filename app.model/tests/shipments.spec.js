const { test, expect } = require('@playwright/test');
const CommonAction = require('../pages/common.action.js');
const LoginPage = require('../pages/login.page.js');
const ShipmentsPage = require('../pages/shipments.page.js');
const data = require('../data/test-data.json');
const shipmentData = require('../data/shipment-data.json');

test.describe("Shipment Tests", () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        const action = new CommonAction(page);

        await action.navigateToApp(); // Open App Portal
        await loginPage.login(data.teamOwner.email, data.teamOwner.password); // Login to App portal
        await action.fixedMenuBar();
    });

    test('Create Assigned Current Dated Shipment', async ({ page }) => {
        const shipment = new ShipmentsPage(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentAssignedDetails.teamMember); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentAssignedDetails.sourceRef); // Input source reference
        await shipment.fillUpCustomerDetails( // Fill up customer details
            shipmentData.shipmentAssignedDetails.pickup,
            shipmentData.shipmentAssignedDetails.dropOff,
            shipmentData.shipmentAssignedDetails.customerManual,
            shipmentData.shipmentAssignedDetails.phone,
            shipmentData.shipmentAssignedDetails.email
        );
        await shipment.fillUpLoadDetails( // Fill up load details
            shipmentData.shipmentAssignedDetails.quantity,
            shipmentData.shipmentAssignedDetails.volume,
            shipmentData.shipmentAssignedDetails.weight,
            shipmentData.shipmentAssignedDetails.length,
            shipmentData.shipmentAssignedDetails.width,
            shipmentData.shipmentAssignedDetails.height
        );

        await shipment.createShipment();
    });

    test('Create Unassigned Current Dated Shipment', async ({ page }) => {
        const shipment = new ShipmentsPage(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentUnassignedDetails.teamMember); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentUnassignedDetails.sourceRef); // Input source reference
        await shipment.fillUpCustomerDetails( // Fill up customer details
            shipmentData.shipmentUnassignedDetails.pickup,
            shipmentData.shipmentUnassignedDetails.dropOff,
            shipmentData.shipmentUnassignedDetails.customerManual,
            shipmentData.shipmentUnassignedDetails.phone,
            shipmentData.shipmentUnassignedDetails.email
        );
        await shipment.fillUpLoadDetails( // Fill up load details
            shipmentData.shipmentUnassignedDetails.quantity,
            shipmentData.shipmentUnassignedDetails.volume,
            shipmentData.shipmentUnassignedDetails.weight,
            shipmentData.shipmentUnassignedDetails.length,
            shipmentData.shipmentUnassignedDetails.width,
            shipmentData.shipmentUnassignedDetails.height
        );
        await shipment.tickSelectDate();
        await shipment.createShipment();
    });

    test('Create Shipment with autofill customer contact', async ({ page }) => {
        const shipment = new ShipmentsPage(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentAutoCustomer.teamMember); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentAutoCustomer.sourceRef); // Input source reference
        await shipment.fillUpAutoCustomerDetails( // Input auto fill customer details
            shipmentData.shipmentAutoCustomer.pickup,
            shipmentData.shipmentAutoCustomer.dropOff,
            shipmentData.shipmentAutoCustomer.customerAuto
        );
        await shipment.fillUpLoadDetails( // Fill up load details
            shipmentData.shipmentAutoCustomer.quantity,
            shipmentData.shipmentAutoCustomer.volume,
            shipmentData.shipmentAutoCustomer.weight,
            shipmentData.shipmentAutoCustomer.length,
            shipmentData.shipmentAutoCustomer.width,
            shipmentData.shipmentAutoCustomer.height
        );
        await shipment.tickSelectDate();
        await shipment.createShipment();
    });

    test('Create Shipment with no Trip Date', async ({ page }) => {
        const shipment = new ShipmentsPage(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentNoDateDetails.teamMember); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentNoDateDetails.sourceRef); // Input source reference
        await shipment.fillUpCustomerDetails( // Fill up customer details
            shipmentData.shipmentNoDateDetails.pickup,
            shipmentData.shipmentNoDateDetails.dropOff,
            shipmentData.shipmentNoDateDetails.customerManual,
            shipmentData.shipmentNoDateDetails.phone,
            shipmentData.shipmentNoDateDetails.email
        );
        await shipment.fillUpLoadDetails( // Fill up load details
            shipmentData.shipmentNoDateDetails.quantity,
            shipmentData.shipmentNoDateDetails.volume,
            shipmentData.shipmentNoDateDetails.weight,
            shipmentData.shipmentNoDateDetails.length,
            shipmentData.shipmentNoDateDetails.width,
            shipmentData.shipmentNoDateDetails.height
        );
        await shipment.createShipment();
    });

    test('Create Unassigned Future Dated Shipment', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page); // Define `action` here

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentFutureUnssignedDetails.teamMember); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentFutureUnssignedDetails.sourceRef); // Input source reference
        await shipment.fillUpCustomerDetails( // Fill up customer details
            shipmentData.shipmentFutureUnssignedDetails.pickup,
            shipmentData.shipmentFutureUnssignedDetails.dropOff,
            shipmentData.shipmentFutureUnssignedDetails.customerManual,
            shipmentData.shipmentFutureUnssignedDetails.phone,
            shipmentData.shipmentFutureUnssignedDetails.email
        );
        await shipment.fillUpLoadDetails( // Fill up load details
            shipmentData.shipmentFutureUnssignedDetails.quantity,
            shipmentData.shipmentFutureUnssignedDetails.volume,
            shipmentData.shipmentFutureUnssignedDetails.weight,
            shipmentData.shipmentFutureUnssignedDetails.length,
            shipmentData.shipmentFutureUnssignedDetails.width,
            shipmentData.shipmentFutureUnssignedDetails.height
        );
        await shipment.tickSelectDate(); // Tick select date 
        let futureDate = await action.getFutureDate(); // Get future date
        await shipment.selectDate(futureDate.toString()); // Select date  
        await shipment.createShipment(); // Click create button
    });

    test('Create Assigned Future Dated Shipment', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page); // Define `action` here

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentFutureAssignedDetails.teamMember); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentFutureAssignedDetails.sourceRef); // Input source reference
        await shipment.fillUpCustomerDetails( // Fill up customer details
            shipmentData.shipmentFutureAssignedDetails.pickup,
            shipmentData.shipmentFutureAssignedDetails.dropOff,
            shipmentData.shipmentFutureAssignedDetails.customerManual,
            shipmentData.shipmentFutureAssignedDetails.phone,
            shipmentData.shipmentFutureAssignedDetails.email
        );
        await shipment.fillUpLoadDetails( // Fill up load details
            shipmentData.shipmentFutureAssignedDetails.quantity,
            shipmentData.shipmentFutureAssignedDetails.volume,
            shipmentData.shipmentFutureAssignedDetails.weight,
            shipmentData.shipmentFutureAssignedDetails.length,
            shipmentData.shipmentFutureAssignedDetails.width,
            shipmentData.shipmentFutureAssignedDetails.height
        );
        await shipment.tickSelectDate(); // Tick select date 
        let futureDate = await action.getFutureDate(); // Get future date
        await shipment.selectDate(futureDate.toString()); // Select date  
        await shipment.createShipment(); // Click create button
    });

    test('Updating of Shipment from current to future', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page); // Define `action` here

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentCurrentToFuture.teamMember); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentCurrentToFuture.sourceRef); // input source ref
        await shipment.fillUpAutoCustomerDetails( // Input auto fill customer details
            shipmentData.shipmentAutoCustomer.pickup,
            shipmentData.shipmentAutoCustomer.dropOff,
            shipmentData.shipmentAutoCustomer.customerAuto
        );
        await shipment.tickSelectDate();
        await shipment.createShipment(); //click create button

        //Update Shipment Details
        await shipment.selectSourceReferenceView();
        await shipment.editShipment(shipmentData.shipmentCurrentToFuture.sourceRef);
        let futureDate = await action.getFutureDate(); //get future date
        await shipment.selectDate(futureDate.toString()); //select date
        await shipment.updateShipment(); //click update button  
    });

    test('Updating of Shipment from future to current', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page); // Define `action` here

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentFutureToCurrent.teamMember); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentFutureToCurrent.sourceRef); // input source ref
        await shipment.fillUpAutoCustomerDetails( // Input auto fill customer details
            shipmentData.shipmentAutoCustomer.pickup,
            shipmentData.shipmentAutoCustomer.dropOff,
            shipmentData.shipmentAutoCustomer.customerAuto
        );
        let futureDate = await action.getFutureDate(); //get future date
        await shipment.selectDate(futureDate.toString()); //select date
        await shipment.createShipment(); //click create button

        //Update Shipment Details
        await shipment.selectSourceReferenceView();
        await shipment.editShipment(shipmentData.shipmentCurrentToFuture.sourceRef);
        let currentDate = await action.getCurrentDate(); //get future date
        await shipment.selectDate(currentDate.toString());
        await shipment.updateShipment(); //click update button  
    });


    test('Create Shipment with different Drop off Date', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDifferentDOdate.teamMember); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentDifferentDOdate.sourceRef); // Input source reference
        await shipment.fillUpAutoCustomerDetails( // Input auto fill customer details
            shipmentData.shipmentAutoCustomer.pickup,
            shipmentData.shipmentAutoCustomer.dropOff,
            shipmentData.shipmentAutoCustomer.customerAuto
        );
        await shipment.fillUpLoadDetails( // Fill up load details
            shipmentData.shipmentAutoCustomer.quantity,
            shipmentData.shipmentAutoCustomer.volume,
            shipmentData.shipmentAutoCustomer.weight,
            shipmentData.shipmentAutoCustomer.length,
            shipmentData.shipmentAutoCustomer.width,
            shipmentData.shipmentAutoCustomer.height
        );

        await shipment.tickSelectDate();
        await shipment.selectDropoffOptions();
        let futureDate = await action.getFutureDate(); //get future date
        await shipment.selectDate(futureDate.toString()); //select date
        await shipment.createShipment();
    });

    test('Create Tracking Link for Future-Dated Unassigned Shipment', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        // Opening the Add Shipments page and filling in the form
        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentTrackinglinkFutureUnassigned.teamMember); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentTrackinglinkFutureUnassigned.sourceRef); // Input source reference
        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentAutoCustomer.pickup,
            shipmentData.shipmentAutoCustomer.dropOff,
            shipmentData.shipmentTrackinglinkFutureUnassigned.customerAuto
        );
        await shipment.fillUpLoadDetails(
            shipmentData.shipmentAutoCustomer.quantity,
            shipmentData.shipmentAutoCustomer.volume,
            shipmentData.shipmentAutoCustomer.weight,
            shipmentData.shipmentAutoCustomer.length,
            shipmentData.shipmentAutoCustomer.width,
            shipmentData.shipmentAutoCustomer.height
        );

        // Selecting the future date
        await shipment.tickSelectDate();
        let futureDate = await action.getFutureDate(); // Get future date
        await shipment.selectDate(futureDate.toString()); // Select date
        await shipment.createShipment(); // Click create button
        await shipment.selectSourceReferenceView();  // Switch to the source reference view
        const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
        await shipment.selectShipment(shipmentData.shipmentTrackinglinkFutureUnassigned.sourceRef); // Trigger the popup (new tab)
        const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page2, '/shipments/details/');  // Verify correct URL in the new tab
        const newShipment = await action.waitForNewTabAndCreatePage(page2, ShipmentsPage, 60000);
        await newShipment.createTrackingLink();
        await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab
    });

    test('Create Tracking Link for Future-Dated Assigned Shipment', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        // Opening the Add Shipments page and filling in the form
        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentTrackinglinkFutureAssigned.teamMember); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentTrackinglinkFutureAssigned.sourceRef); // Input source reference
        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentAutoCustomer.pickup,
            shipmentData.shipmentAutoCustomer.dropOff,
            shipmentData.shipmentTrackinglinkFutureAssigned.customerAuto
        );
        await shipment.fillUpLoadDetails(
            shipmentData.shipmentAutoCustomer.quantity,
            shipmentData.shipmentAutoCustomer.volume,
            shipmentData.shipmentAutoCustomer.weight,
            shipmentData.shipmentAutoCustomer.length,
            shipmentData.shipmentAutoCustomer.width,
            shipmentData.shipmentAutoCustomer.height
        );

        // Selecting the future date
        await shipment.tickSelectDate();
        let futureDate = await action.getFutureDate(); // Get future date
        await shipment.selectDate(futureDate.toString()); // Select date
        await shipment.createShipment(); // Click create button
        await shipment.selectSourceReferenceView();  // Switch to the source reference view
        const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
        await shipment.selectShipment(shipmentData.shipmentTrackinglinkFutureAssigned.sourceRef); // Trigger the popup (new tab)
        const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page2, '/shipments/details/');  // Verify correct URL in the new tab
        const newShipment = await action.waitForNewTabAndCreatePage(page2, ShipmentsPage, 60000);
        await newShipment.createTrackingLink();
        await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab
    });

    test('Create Tracking Link for Current-Dated Assigned Shipment', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        // Opening the Add Shipments page and filling in the form
        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentTrackinglinkCurrentAssigned.teamMember); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentTrackinglinkCurrentAssigned.sourceRef); // Input source reference
        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentAutoCustomer.pickup,
            shipmentData.shipmentAutoCustomer.dropOff,
            shipmentData.shipmentTrackinglinkCurrentAssigned.customerAuto
        );
        await shipment.fillUpLoadDetails(
            shipmentData.shipmentAutoCustomer.quantity,
            shipmentData.shipmentAutoCustomer.volume,
            shipmentData.shipmentAutoCustomer.weight,
            shipmentData.shipmentAutoCustomer.length,
            shipmentData.shipmentAutoCustomer.width,
            shipmentData.shipmentAutoCustomer.height
        );

        // Selecting the future date
        await shipment.tickSelectDate();
        await shipment.createShipment(); // Click create button
        await shipment.selectSourceReferenceView();  // Switch to the source reference view
        const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
        await shipment.selectShipment(shipmentData.shipmentTrackinglinkCurrentAssigned.sourceRef); // Trigger the popup (new tab)
        const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page2, '/shipments/details/');  // Verify correct URL in the new tab
        const newShipment = await action.waitForNewTabAndCreatePage(page2, ShipmentsPage, 60000);
        await newShipment.createTrackingLink();
        await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab
    });

    test('Create Tracking Link for Current-Dated Unassigned Shipment', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        // Opening the Add Shipments page and filling in the form
        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentTrackinglinkCurrentUnassigned.teamMember); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentTrackinglinkCurrentUnassigned.sourceRef); // Input source reference
        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentAutoCustomer.pickup,
            shipmentData.shipmentAutoCustomer.dropOff,
            shipmentData.shipmentTrackinglinkCurrentUnassigned.customerAuto
        );
        await shipment.fillUpLoadDetails(
            shipmentData.shipmentAutoCustomer.quantity,
            shipmentData.shipmentAutoCustomer.volume,
            shipmentData.shipmentAutoCustomer.weight,
            shipmentData.shipmentAutoCustomer.length,
            shipmentData.shipmentAutoCustomer.width,
            shipmentData.shipmentAutoCustomer.height
        );

        // Selecting the future date
        await shipment.tickSelectDate();
        await shipment.createShipment(); // Click create button
        await shipment.selectSourceReferenceView();  // Switch to the source reference view
        const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
        await shipment.selectShipment(shipmentData.shipmentTrackinglinkCurrentUnassigned.sourceRef); // Trigger the popup (new tab)
        const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page2, '/shipments/details/');  // Verify correct URL in the new tab
        const newShipment = await action.waitForNewTabAndCreatePage(page2, ShipmentsPage, 60000);
        await newShipment.createTrackingLink();
        await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab
    });

    test('Updating customer contact details and addresses', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.updateShipmentContact.teamMember); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.updateShipmentContact.sourceRef); // Input source reference
        await shipment.fillUpCustomerDetails( // Fill up customer details
            shipmentData.updateShipmentContact.pickup,
            shipmentData.updateShipmentContact.dropOff,
            shipmentData.updateShipmentContact.customerManual,
            shipmentData.updateShipmentContact.phone,
            shipmentData.updateShipmentContact.email
        );

        await shipment.createShipment();

        //Update Shipment Contact Details
        await shipment.selectSourceReferenceView();
        await shipment.editShipment(shipmentData.updateShipmentContact.sourceRef);
        await shipment.fillUpCustomerDetails(
            shipmentData.updateShipmentContact.newPickup,
            shipmentData.updateShipmentContact.newDropoff,
            shipmentData.updateShipmentContact.newCustomerManual,
            shipmentData.updateShipmentContact.newPhone,
            shipmentData.updateShipmentContact.newEmail
        );
        await shipment.updateShipment();
    });

    test('Update Shipment Load', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.updateShipmentLoad.teamMember); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.updateShipmentLoad.sourceRef); // Input source reference
        await shipment.fillUpAutoCustomerDetails( // Fill up customer details
            shipmentData.updateShipmentLoad.pickup,
            shipmentData.updateShipmentLoad.dropOff,
            shipmentData.updateShipmentLoad.customerAuto,
        );

        await shipment.fillUpLoadDetails( // Fill up load details
            shipmentData.updateShipmentLoad.quantity,
            shipmentData.updateShipmentLoad.volume,
            shipmentData.updateShipmentLoad.weight,
            shipmentData.updateShipmentLoad.length,
            shipmentData.updateShipmentLoad.width,
            shipmentData.updateShipmentLoad.height
        );


        await shipment.createShipment();

        //Update Load Details
        await shipment.selectSourceReferenceView();
        await shipment.editShipment(shipmentData.updateShipmentLoad.sourceRef);
        await shipment.fillUpLoadDetails( // Fill up load details
            shipmentData.updateShipmentLoad.newQuantity,
            shipmentData.updateShipmentLoad.newVolume,
            shipmentData.updateShipmentLoad.newWeight,
            shipmentData.updateShipmentLoad.newLength,
            shipmentData.updateShipmentLoad.newWidth,
            shipmentData.updateShipmentLoad.newHeight
        );
        await shipment.updateShipment();
    });

    test('Update Shipment Skills,Notes,Run and Custom Field', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.updateOtherDetails.teamMember); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.updateOtherDetails.sourceRef); // Input source reference
        await shipment.fillUpAutoCustomerDetails( // Fill up customer details
            shipmentData.updateOtherDetails.pickup,
            shipmentData.updateOtherDetails.dropOff,
            shipmentData.updateOtherDetails.customerAuto,
        );

        await shipment.fillUpNotes(
            shipmentData.updateOtherDetails.notes
        );

        await shipment.selectSkill(
            shipmentData.updateOtherDetails.skill
        );
        await shipment.fillUpCustomField(
            shipmentData.updateOtherDetails.customField
        );
        await shipment.fillUpRun(
            shipmentData.updateOtherDetails.run
        );

        await shipment.createShipment();

        //Update Other Fields
        await shipment.selectSourceReferenceView();
        await shipment.editShipment(shipmentData.updateOtherDetails.sourceRef);

        await shipment.fillUpNotes(
            shipmentData.updateOtherDetails.newNotes
        );

        await shipment.selectSkill(
            shipmentData.updateOtherDetails.newSkill
        );
        await shipment.fillUpCustomField(
            shipmentData.updateOtherDetails.newCustomField
        );
        await shipment.fillUpRun(
            shipmentData.updateOtherDetails.newRun
        );

        await shipment.updateShipment();
    });


    test('Updating Team Member for Shipment Assigned to Unassigned Driver', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentAssignedToUnassigned.teamMember); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentAssignedToUnassigned.sourceRef); // Input source reference
        await shipment.fillUpAutoCustomerDetails( // Fill up customer details
            shipmentData.shipmentAssignedToUnassigned.pickup,
            shipmentData.shipmentAssignedToUnassigned.dropOff,
            shipmentData.shipmentAssignedToUnassigned.customerAuto,
        );

        await shipment.createShipment();

        //Update Shipment Assignee
        await shipment.selectSourceReferenceView();
        await shipment.editShipment(shipmentData.shipmentAssignedToUnassigned.sourceRef);
        await shipment.selectTeamMember(
            shipmentData.shipmentAssignedToUnassigned.newTeamMember
        );

        await shipment.updateShipment();
    });

    test('Updating Team Member for Shipment Assigned to Another Driver', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentAssignedToAnotherDriver.teamMember); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentAssignedToAnotherDriver.sourceRef); // Input source reference
        await shipment.fillUpAutoCustomerDetails( // Fill up customer details
            shipmentData.shipmentAssignedToAnotherDriver.pickup,
            shipmentData.shipmentAssignedToAnotherDriver.dropOff,
            shipmentData.shipmentAssignedToAnotherDriver.customerAuto,
        );

        await shipment.createShipment();

        //Update Shipment Assignee
        await shipment.selectSourceReferenceView();
        await shipment.editShipment(shipmentData.shipmentAssignedToAnotherDriver.sourceRef);
        await shipment.selectTeamMember(
            shipmentData.shipmentAssignedToAnotherDriver.newTeamMember
        );

        await shipment.updateShipment();
    });

    test('Updating Shipment Team Region', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamRegion(shipmentData.shipmentTeamRegion.teamRegion); // Select a driver
        await shipment.selectTeamMember(shipmentData.shipmentTeamRegion.teamMember); //Select TR
        await shipment.fillUpSourceReference(shipmentData.shipmentTeamRegion.sourceRef); // Input source reference
        await shipment.fillUpAutoCustomerDetails( // Fill up customer details
            shipmentData.shipmentTeamRegion.pickup,
            shipmentData.shipmentTeamRegion.dropOff,
            shipmentData.shipmentTeamRegion.customerAuto,
        );

        await shipment.createShipment();

        //Update Shipment Team Region
        await shipment.selectSourceReferenceView();
        await shipment.editShipment(shipmentData.shipmentTeamRegion.sourceRef);
        await shipment.selectTeamRegion(shipmentData.shipmentTeamRegion.newteamRegion); // Select a new TR

        await shipment.updateShipment();
    });


    test('Updating Shipment Dropoff Appointment Time', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamRegion(shipmentData.shipmentDropoffApptTime.teamRegion); // Select a driver
        await shipment.selectTeamMember(shipmentData.shipmentDropoffApptTime.teamMember); //Select TR
        await shipment.fillUpSourceReference(shipmentData.shipmentDropoffApptTime.sourceRef); // Input source reference
        await shipment.fillUpAutoCustomerDetails( // Fill up customer details
            shipmentData.shipmentDropoffApptTime.pickup,
            shipmentData.shipmentDropoffApptTime.dropOff,
            shipmentData.shipmentDropoffApptTime.customerAuto,
        );
        await shipment.selectDropoffOptions();
        await shipment.selectTime(shipmentData.shipmentDropoffApptTime.ApptTime);
        await shipment.createShipment();

        await shipment.selectSourceReferenceView();
        await shipment.editShipment(shipmentData.shipmentDropoffApptTime.sourceRef);
        await shipment.selectDropoffOptions();
        await shipment.clearApptTime();
        await shipment.updateTime(shipmentData.shipmentDropoffApptTime.newApptTime, 6000);  //Update Shipment DropOff Appointment time

        await shipment.updateShipment();
    });


    test('Updating Shipment Pickup Appointment Time', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamRegion(shipmentData.shipmentPickupApptTime.teamRegion); // Select a driver
        await shipment.selectTeamMember(shipmentData.shipmentPickupApptTime.teamMember); //Select TR
        await shipment.fillUpSourceReference(shipmentData.shipmentPickupApptTime.sourceRef); // Input source reference
        await shipment.fillUpAutoCustomerDetails( // Fill up customer details
            shipmentData.shipmentPickupApptTime.pickup,
            shipmentData.shipmentPickupApptTime.dropOff,
            shipmentData.shipmentPickupApptTime.customerAuto,
        );
        await shipment.selectPickupOptions();
        await shipment.selectTime(shipmentData.shipmentPickupApptTime.ApptTime);
        await shipment.createShipment();

        await shipment.selectSourceReferenceView();
        await shipment.editShipment(shipmentData.shipmentPickupApptTime.sourceRef);
        await shipment.selectPickupOptions();
        await shipment.clearApptTime();
        await shipment.updateTime(shipmentData.shipmentPickupApptTime.newApptTime, 6000);

        await shipment.updateShipment();
    });

    test('Single deletion of Shipment', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.goToShipmentPage();
        await shipment.creationOfShipment(
            shipmentData.shipmentCreate.sourceRef
        );

        //Delete
        await shipment.selectSourceReferenceView();
        await shipment.deleteShipment(
            shipmentData.shipmentCreate.sourceRef
        );
        await action.verifySuccessMessage('Shipment was deleted!');

    });

    test('Bulk deletion of Shipments', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.goToShipmentPage();

        //1st shipment creation
        await shipment.creationOfShipment(
            shipmentData.shipmentCreate.sourceRef
        );

        //2nd shipment creation
        await shipment.creationOfShipment(
            shipmentData.shipmentCreate.sourceRef
        );
        await shipment.selectAll();
        await shipment.bulkDelete();
        await action.verifySuccessMessage('shipments have been deleted!');

    });


});
