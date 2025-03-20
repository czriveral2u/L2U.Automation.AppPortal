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
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberAssigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef1); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );
        await shipment.fillUpLoadDetails( // Fill up load details
            shipmentData.shipmentDetails.quantity,
            shipmentData.shipmentDetails.volume,
            shipmentData.shipmentDetails.weight,
            shipmentData.shipmentDetails.length,
            shipmentData.shipmentDetails.width,
            shipmentData.shipmentDetails.height
        );

        await shipment.createShipment();
        await action.verifySuccessMessage('Successfully created a shipment');

        //delete
        await shipment.selectSourceReferenceView();
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef1
        );
    });

    test('Create Unassigned Current Dated Shipment', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberUnassigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef2); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );
        await shipment.fillUpLoadDetails( // Fill up load details
            shipmentData.shipmentDetails.quantity,
            shipmentData.shipmentDetails.volume,
            shipmentData.shipmentDetails.weight,
            shipmentData.shipmentDetails.length,
            shipmentData.shipmentDetails.width,
            shipmentData.shipmentDetails.height
        );
        await shipment.tickSelectDate();
        await shipment.createShipment();
        await action.verifySuccessMessage('Successfully created a shipment');

        //delete
        await shipment.selectSourceReferenceView();
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef2
        );
    });


    test('Create Assigned Past Dated Shipment', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberAssigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef3); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );
        await shipment.fillUpLoadDetails( // Fill up load details
            shipmentData.shipmentDetails.quantity,
            shipmentData.shipmentDetails.volume,
            shipmentData.shipmentDetails.weight,
            shipmentData.shipmentDetails.length,
            shipmentData.shipmentDetails.width,
            shipmentData.shipmentDetails.height
        );

        await shipment.tickSelectDate();
        //bypass the calendar pickup to input past date
        let pastDate = await action.getPastDate(); //get past date
        await shipment.selectDate(pastDate.toString()); //select date  
        await shipment.createShipment();
        await action.verifySuccessMessage('Successfully created a shipment');

        await shipment.filterStatus("All");

        //delete
        await shipment.selectSourceReferenceView();
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef3
        );
    });

    test('Create Unassigned Past Dated Shipment', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberUnassigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef4); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );
        await shipment.fillUpLoadDetails( // Fill up load details
            shipmentData.shipmentDetails.quantity,
            shipmentData.shipmentDetails.volume,
            shipmentData.shipmentDetails.weight,
            shipmentData.shipmentDetails.length,
            shipmentData.shipmentDetails.width,
            shipmentData.shipmentDetails.height
        );

        await shipment.tickSelectDate();
        //bypass the calendar pickup to input past date
        let pastDate = await action.getPastDate(); //get past date
        await shipment.selectDate(pastDate.toString()); //select date  
        await shipment.createShipment();
        await action.verifySuccessMessage('Successfully created a shipment');

        //delete
        await shipment.selectSourceReferenceView();
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef4
        );
    });



    test('Create Shipment with autofill customer contact', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberAssigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef5); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );
        await shipment.fillUpLoadDetails( // Fill up load details
            shipmentData.shipmentDetails.quantity,
            shipmentData.shipmentDetails.volume,
            shipmentData.shipmentDetails.weight,
            shipmentData.shipmentDetails.length,
            shipmentData.shipmentDetails.width,
            shipmentData.shipmentDetails.height
        );
        await shipment.tickSelectDate();
        await shipment.createShipment();
        await action.verifySuccessMessage('Successfully created a shipment');

        //delete
        await shipment.selectSourceReferenceView();
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef5
        );
    });

    test('Create Shipment with no Trip Date', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberUnassigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef6); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );
        await shipment.fillUpLoadDetails( // Fill up load details
            shipmentData.shipmentDetails.quantity,
            shipmentData.shipmentDetails.volume,
            shipmentData.shipmentDetails.weight,
            shipmentData.shipmentDetails.length,
            shipmentData.shipmentDetails.width,
            shipmentData.shipmentDetails.height
        );
        await shipment.createShipment();
        await action.verifySuccessMessage('Successfully created a shipment');

        //delete
        await shipment.selectSourceReferenceView();
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef6
        );
    });

    test('Create Unassigned Future Dated Shipment', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page); // Define `action` here

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberUnassigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef7); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );
        await shipment.fillUpLoadDetails( // Fill up load details
            shipmentData.shipmentDetails.quantity,
            shipmentData.shipmentDetails.volume,
            shipmentData.shipmentDetails.weight,
            shipmentData.shipmentDetails.length,
            shipmentData.shipmentDetails.width,
            shipmentData.shipmentDetails.height
        );
        await shipment.tickSelectDate(); // Tick select date 
        let futureDate = await action.getFutureDate(); // Get future date
        await shipment.selectDate(futureDate.toString()); // Select date  
        await shipment.createShipment(); // Click create button
        await action.verifySuccessMessage('Successfully created a shipment');

        //delete
        await shipment.selectSourceReferenceView();
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef7
        );
    });

    test('Create Assigned Future Dated Shipment', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page); // Define `action` here

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberAssigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef8); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );
        await shipment.fillUpLoadDetails( // Fill up load details
            shipmentData.shipmentDetails.quantity,
            shipmentData.shipmentDetails.volume,
            shipmentData.shipmentDetails.weight,
            shipmentData.shipmentDetails.length,
            shipmentData.shipmentDetails.width,
            shipmentData.shipmentDetails.height
        );
        await shipment.tickSelectDate(); // Tick select date 
        let futureDate = await action.getFutureDate(); // Get future date
        await shipment.selectDate(futureDate.toString()); // Select date  
        await shipment.createShipment(); // Click create button
        await action.verifySuccessMessage('Successfully created a shipment');

        //delete
        await shipment.selectSourceReferenceView();
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef8
        );
    });

    test('Updating of Shipment from current to future', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page); // Define `action` here

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberAssigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef9); // input source ref
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );
        await shipment.tickSelectDate();
        await shipment.createShipment(); //click create button

        //Update Shipment Details
        await shipment.selectSourceReferenceView();
        await shipment.editShipment(shipmentData.shipmentSourceReference.sourceRef9);
        let futureDate = await action.getFutureDate(); //get future date
        await shipment.selectDate(futureDate.toString()); //select date
        await shipment.updateShipment(); //click update button    
        await action.verifySuccessMessage('Shipment updated');

        //delete
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef9
        );
    });

    test('Updating of Shipment from future to current', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page); // Define `action` here

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberAssigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef10); // input source ref
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );
        let futureDate = await action.getFutureDate(); //get future date
        await shipment.selectDate(futureDate.toString()); //select date
        await shipment.createShipment(); //click create button

        //Update Shipment Details
        await shipment.selectSourceReferenceView();
        await shipment.editShipment(shipmentData.shipmentSourceReference.sourceRef10);
        let currentDate = await action.getCurrentDate(); //get future date
        await shipment.selectDate(currentDate.toString());
        await shipment.updateShipment(); //click update button  
        await action.verifySuccessMessage('Shipment updated');

        //delete
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef10
        );
    });


    test('Create Shipment with different Drop off Date', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberAssigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef11); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );
        await shipment.fillUpLoadDetails( // Fill up load details
            shipmentData.shipmentDetails.quantity,
            shipmentData.shipmentDetails.volume,
            shipmentData.shipmentDetails.weight,
            shipmentData.shipmentDetails.length,
            shipmentData.shipmentDetails.width,
            shipmentData.shipmentDetails.height
        );

        await shipment.tickSelectDate();
        await shipment.selectDropoffOptions();
        let futureDate = await action.getFutureDate(); //get future date
        await shipment.selectDate(futureDate.toString()); //select date
        await shipment.createShipment();
        await action.verifySuccessMessage('Successfully created a shipment');

        //delete
        await shipment.selectSourceReferenceView();
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef11
        );
    });

    test('Create Tracking Link for Future-Dated Unassigned Shipment', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        // Opening the Add Shipments page and filling in the form
        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberUnassigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef12); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );

        await shipment.fillUpLoadDetails(
            shipmentData.shipmentDetails.quantity,
            shipmentData.shipmentDetails.volume,
            shipmentData.shipmentDetails.weight,
            shipmentData.shipmentDetails.length,
            shipmentData.shipmentDetails.width,
            shipmentData.shipmentDetails.height
        );

        // Selecting the future date
        await shipment.tickSelectDate();
        let futureDate = await action.getFutureDate(); // Get future date
        await shipment.selectDate(futureDate.toString()); // Select date
        await shipment.createShipment(); // Click create button
        await shipment.selectSourceReferenceView();  // Switch to the source reference view
        const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
        await shipment.selectShipment(shipmentData.shipmentSourceReference.sourceRef12); // Trigger the popup (new tab)
        const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page2, '/shipments/details/');  // Verify correct URL in the new tab
        const newShipment = await action.waitForNewTabAndCreatePage(page2, ShipmentsPage, 60000);
        await newShipment.createTrackingLink();
        await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab      

        //delete
        await action.switchBackTab(page);
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef12
        );
    });

    test('Create Tracking Link for Future-Dated Assigned Shipment', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        // Opening the Add Shipments page and filling in the form
        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberAssigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef13); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );
        await shipment.fillUpLoadDetails(
            shipmentData.shipmentDetails.quantity,
            shipmentData.shipmentDetails.volume,
            shipmentData.shipmentDetails.weight,
            shipmentData.shipmentDetails.length,
            shipmentData.shipmentDetails.width,
            shipmentData.shipmentDetails.height
        );

        // Selecting the future date
        await shipment.tickSelectDate();
        let futureDate = await action.getFutureDate(); // Get future date
        await shipment.selectDate(futureDate.toString()); // Select date
        await shipment.createShipment(); // Click create button
        await shipment.selectSourceReferenceView();  // Switch to the source reference view
        const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
        await shipment.selectShipment(shipmentData.shipmentSourceReference.sourceRef13); // Trigger the popup (new tab)
        const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page2, '/shipments/details/');  // Verify correct URL in the new tab
        const newShipment = await action.waitForNewTabAndCreatePage(page2, ShipmentsPage, 60000);
        await newShipment.createTrackingLink();
        await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab      

        //delete
        await action.switchBackTab(page);
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef13
        );
    });

    test('Create Tracking Link for Current-Dated Assigned Shipment', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        // Opening the Add Shipments page and filling in the form
        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberAssigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef14); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );
        await shipment.fillUpLoadDetails(
            shipmentData.shipmentDetails.quantity,
            shipmentData.shipmentDetails.volume,
            shipmentData.shipmentDetails.weight,
            shipmentData.shipmentDetails.length,
            shipmentData.shipmentDetails.width,
            shipmentData.shipmentDetails.height
        );

        // Selecting the future date
        await shipment.tickSelectDate();
        await shipment.createShipment(); // Click create button
        await shipment.selectSourceReferenceView();  // Switch to the source reference view
        const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
        await shipment.selectShipment(shipmentData.shipmentSourceReference.sourceRef14); // Trigger the popup (new tab)
        const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page2, '/shipments/details/');  // Verify correct URL in the new tab
        const newShipment = await action.waitForNewTabAndCreatePage(page2, ShipmentsPage, 60000);
        await newShipment.createTrackingLink();
        await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab      

        //delete
        await action.switchBackTab(page);
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef14
        );
    });

    test('Create Tracking Link for Current-Dated Unassigned Shipment', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        // Opening the Add Shipments page and filling in the form
        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberUnassigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef15); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );
        await shipment.fillUpLoadDetails(
            shipmentData.shipmentDetails.quantity,
            shipmentData.shipmentDetails.volume,
            shipmentData.shipmentDetails.weight,
            shipmentData.shipmentDetails.length,
            shipmentData.shipmentDetails.width,
            shipmentData.shipmentDetails.height
        );

        // Selecting the future date
        await shipment.tickSelectDate();
        await shipment.createShipment(); // Click create button
        await shipment.selectSourceReferenceView();  // Switch to the source reference view
        const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
        await shipment.selectShipment(shipmentData.shipmentSourceReference.sourceRef15); // Trigger the popup (new tab)
        const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page2, '/shipments/details/');  // Verify correct URL in the new tab
        const newShipment = await action.waitForNewTabAndCreatePage(page2, ShipmentsPage, 60000);
        await newShipment.createTrackingLink();
        await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab      

        //delete
        await action.switchBackTab(page);
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef15
        );
    });

    test('Create Tracking Link for Past-Dated Unassigned Shipment', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        // Opening the Add Shipments page and filling in the form
        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberUnassigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef16); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );
        await shipment.fillUpLoadDetails(
            shipmentData.shipmentDetails.quantity,
            shipmentData.shipmentDetails.volume,
            shipmentData.shipmentDetails.weight,
            shipmentData.shipmentDetails.length,
            shipmentData.shipmentDetails.width,
            shipmentData.shipmentDetails.height
        );

        // Selecting the past date
        await shipment.tickSelectDate();
        //bypass the calendar pickup to input past date
        let pastDate = await action.getPastDate(); //get past date
        await shipment.selectDate(pastDate.toString()); //select date  
        await shipment.createShipment();

        await shipment.selectSourceReferenceView();  // Switch to the source reference view
        const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
        await shipment.selectShipment(shipmentData.shipmentSourceReference.sourceRef16); // Trigger the popup (new tab)
        const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page2, '/shipments/details/');  // Verify correct URL in the new tab
        const newShipment = await action.waitForNewTabAndCreatePage(page2, ShipmentsPage, 60000);
        await newShipment.createTrackingLink();
        await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab      

        //delete
        await action.switchBackTab(page);
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef16
        );
    });


    test('Create Tracking Link for Past-Dated Assigned Shipment', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        // Opening the Add Shipments page and filling in the form
        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberAssigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef17); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );
        await shipment.fillUpLoadDetails(
            shipmentData.shipmentDetails.quantity,
            shipmentData.shipmentDetails.volume,
            shipmentData.shipmentDetails.weight,
            shipmentData.shipmentDetails.length,
            shipmentData.shipmentDetails.width,
            shipmentData.shipmentDetails.height
        );

        // Selecting the past date
        await shipment.tickSelectDate();
        //bypass the calendar pickup to input past date
        let pastDate = await action.getPastDate(); //get past date
        await shipment.selectDate(pastDate.toString()); //select date  
        await shipment.createShipment();
        await shipment.filterStatus("All");
        await shipment.selectSourceReferenceView();  // Switch to the source reference view
        const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
        await shipment.selectShipment(shipmentData.shipmentSourceReference.sourceRef17); // Trigger the popup (new tab)
        const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page2, '/shipments/details/');  // Verify correct URL in the new tab
        const newShipment = await action.waitForNewTabAndCreatePage(page2, ShipmentsPage, 60000);
        await newShipment.createTrackingLink();
        await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab      

        //delete
        await action.switchBackTab(page);
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef17
        );
    });

    test('Updating customer contact details and addresses', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberAssigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef18); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );

        await shipment.createShipment();

        //Update Shipment Contact Details
        await shipment.selectSourceReferenceView();
        await shipment.editShipment(shipmentData.shipmentSourceReference.sourceRef18);

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.newCustomer
        );

        await shipment.updateShipment();
        await action.verifySuccessMessage('Shipment updated');

        //delete
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef18
        );
    });

    test('Update Shipment Load', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberAssigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef19); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );

        await shipment.fillUpLoadDetails( // Fill up load details
            shipmentData.shipmentDetails.quantity,
            shipmentData.shipmentDetails.volume,
            shipmentData.shipmentDetails.weight,
            shipmentData.shipmentDetails.length,
            shipmentData.shipmentDetails.width,
            shipmentData.shipmentDetails.height
        );


        await shipment.createShipment();

        //Update Load Details
        await shipment.selectSourceReferenceView();
        await shipment.editShipment(shipmentData.shipmentSourceReference.sourceRef19);
        await shipment.fillUpLoadDetails( // Fill up load details
            shipmentData.shipmentDetails.newQuantity,
            shipmentData.shipmentDetails.newVolume,
            shipmentData.shipmentDetails.newWeight,
            shipmentData.shipmentDetails.newLength,
            shipmentData.shipmentDetails.newWidth,
            shipmentData.shipmentDetails.newHeight
        );
        await shipment.updateShipment();
        await action.verifySuccessMessage('Shipment updated');

        //delete
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef19
        );
    });

    test('Update Shipment Skills,Notes,Run and Custom Field', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberAssigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef20); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );

        await shipment.fillUpNotes(
            shipmentData.shipmentDetails.notes
        );

        await shipment.selectSkill(
            shipmentData.shipmentDetails.skill
        );
        await shipment.fillUpCustomField(
            shipmentData.shipmentDetails.customField
        );
        await shipment.fillUpRun(
            shipmentData.shipmentDetails.run
        );

        await shipment.createShipment();

        //Update Other Fields
        await shipment.selectSourceReferenceView();
        await shipment.editShipment(shipmentData.shipmentSourceReference.sourceRef20);

        await shipment.fillUpNotes(
            shipmentData.shipmentDetails.newNotes
        );

        await shipment.selectSkill(
            shipmentData.shipmentDetails.newSkill
        );
        await shipment.fillUpCustomField(
            shipmentData.shipmentDetails.newCustomField
        );
        await shipment.fillUpRun(
            shipmentData.shipmentDetails.newRun
        );

        await shipment.updateShipment();
        await action.verifySuccessMessage('Shipment updated');

        //delete
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef20
        );
    });


    test('Updating Team Member for Shipment Assigned to Unassigned Driver', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberAssigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef21); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );

        await shipment.createShipment();

        //Update Shipment Assignee
        await shipment.selectSourceReferenceView();
        await shipment.editShipment(shipmentData.shipmentSourceReference.sourceRef21);
        await shipment.selectTeamMember(
            shipmentData.shipmentDetails.teamMemberUnassigned
        );

        await shipment.updateShipment();
        await action.verifySuccessMessage('Shipment updated');

        //delete
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef21
        );
    });

    test('Updating Team Member for Shipment Assigned to Another Driver', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberAssigned); // Select a driver
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef22); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );
        await shipment.createShipment();

        //Update Shipment Assignee
        await shipment.selectSourceReferenceView();
        await shipment.editShipment(shipmentData.shipmentSourceReference.sourceRef22);
        await shipment.selectTeamMember(
            shipmentData.shipmentDetails.newTeamMember
        );

        await shipment.updateShipment();
        await action.verifySuccessMessage('Shipment updated');

        //delete
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef22
        );
    });

    test('Updating Shipment Team Region', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamRegion(shipmentData.shipmentDetails.teamRegion); // Select a driver
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberAssigned); //Select TR
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef23); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );

        await shipment.createShipment();

        //Update Shipment Team Region
        await shipment.selectSourceReferenceView();
        await shipment.editShipment(shipmentData.shipmentSourceReference.sourceRef23);
        await shipment.selectTeamRegion(shipmentData.shipmentDetails.newteamRegion); // Select a new TR

        await shipment.updateShipment();
        await action.verifySuccessMessage('Shipment updated');

        //delete
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef23
        );
    });


    test('Updating Shipment Dropoff Appointment Time', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamRegion(shipmentData.shipmentDetails.teamRegion); // Select a driver
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberAssigned); //Select TR
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef24); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );
        await shipment.selectDropoffOptions();
        await shipment.selectTime(shipmentData.shipmentDetails.ApptTime);
        await shipment.createShipment();

        await shipment.selectSourceReferenceView();
        await shipment.editShipment(shipmentData.shipmentSourceReference.sourceRef24);
        await shipment.selectDropoffOptions();
        await shipment.clearApptTime();
        await shipment.updateTime(shipmentData.shipmentDetails.newApptTime);  //Update Shipment DropOff Appointment time

        await shipment.updateShipment();
        await action.verifySuccessMessage('Shipment updated');

        //delete
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef24
        );
    });


    test('Updating Shipment Pickup Appointment Time', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.openAddShipments(); // Open Shipments page
        await shipment.selectTeamRegion(shipmentData.shipmentDetails.teamRegion); // Select a driver
        await shipment.selectTeamMember(shipmentData.shipmentDetails.teamMemberAssigned); //Select TR
        await shipment.fillUpSourceReference(shipmentData.shipmentSourceReference.sourceRef25); // Input source reference
        await shipment.fillUpAddress(
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        await shipment.fillUpAutoCustomerDetails(
            shipmentData.shipmentDetails.customerAuto
        );
        await shipment.selectPickupOptions();
        await shipment.selectTime(shipmentData.shipmentDetails.ApptTime);
        await shipment.createShipment();

        await shipment.selectSourceReferenceView();
        await shipment.editShipment(shipmentData.shipmentSourceReference.sourceRef25);
        await shipment.selectPickupOptions();
        await shipment.clearApptTime();
        await shipment.updateTime(shipmentData.shipmentDetails.newApptTime);

        await shipment.updateShipment();
        await action.verifySuccessMessage('Shipment updated');

        //delete
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef25
        );
    });

    test('Single deletion of Shipment', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.goToShipmentPage();
        await shipment.creationOfShipment(
            shipmentData.shipmentSourceReference.sourceRef26,
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        //Delete
        await shipment.selectSourceReferenceView();
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef26
        );
        await action.verifySuccessMessage('Shipment was deleted!');
    });

    // test('Bulk deletion of Shipments', async ({ page }) => {
    //     const shipment = new ShipmentsPage(page);
    //     const action = new CommonAction(page);

    //     await shipment.goToShipmentPage();

    //     //1st shipment creation
    //     await shipment.creationOfShipment(
    //         shipmentData.shipmentDetails.sourceRef,
    //         shipmentData.shipmentDetails.pickup,
    //         shipmentData.shipmentDetails.dropOff
    //     );

    //     //2nd shipment creation
    //     await shipment.creationOfShipment(
    //         shipmentData.shipmentDetails.sourceRef,
    //         shipmentData.shipmentDetails.pickup,
    //         shipmentData.shipmentDetails.dropOff
    //     );
    //     await shipment.selectAll();
    //     await shipment.bulkDelete();
    //     await action.verifySuccessMessage('shipments have been deleted!');
    // });

    test('Single reassigning of Shipments', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.goToShipmentPage();

        //Creation of Shipment
        await shipment.creationOfShipment(
            shipmentData.shipmentSourceReference.sourceRef27,
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        );

        //ReAssigned
        await shipment.selectSourceReferenceView();
        await shipment.reassignedShipment(
            shipmentData.shipmentSourceReference.sourceRef27
        );
        await action.verifySuccessMessage('Shipment was assigned to');

        //delete
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef27
        );
    });

    // test('Bulk reassigning of Shipments', async ({ page }) => {
    //     const shipment = new ShipmentsPage(page);
    //     const action = new CommonAction(page);

    //     await shipment.goToShipmentPage();

    //     //Creation of Shipments
    //     await shipment.creationOfShipment(
    //         shipmentData.shipmentDetails.sourceRef,
    //         shipmentData.shipmentDetails.pickup,
    //         shipmentData.shipmentDetails.dropOff
    //     );

    //     await shipment.creationOfShipment(
    //         shipmentData.shipmentDetails.sourceRef,
    //         shipmentData.shipmentDetails.pickup,
    //         shipmentData.shipmentDetails.dropOff
    //     );

    //     await shipment.selectAll();
    //     await shipment.bulkAssign();
    //     await action.verifySuccessMessage('have been assigned to');

    //     //delete
    //     await shipment.selectAll();
    //     await shipment.bulkDelete();
    // });


    test('Single Changing of Shipment status', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.goToShipmentPage();

        //Creation of Shipments
        await shipment.creationOfAssignedShipment(
            shipmentData.shipmentSourceReference.sourceRef28,
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff,
            shipmentData.shipmentDetails.teamMemberAssigned,
            shipmentData.shipmentDetails.customerAuto
        );

        //Change Status
        await shipment.selectSourceReferenceView();
        await shipment.changeStatusShipment(
            shipmentData.shipmentSourceReference.sourceRef28
        );
        await action.verifySuccessMessage('Shipment status was changed to');
        await shipment.filterStatus("All");
         //delete
         await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef28
        );
    });


    // test('Bulk Changing of Shipment status', async ({ page }) => {
    //     const shipment = new ShipmentsPage(page);
    //     const action = new CommonAction(page);

    //     await shipment.goToShipmentPage();

    //     //Creation of Shipments
    //     await shipment.creationOfAssignedShipment(
    //         shipmentData.shipmentDetails.sourceRef,
    //         shipmentData.shipmentDetails.pickup,
    //         shipmentData.shipmentDetails.dropOff,
    //         shipmentData.shipmentDetails.teamMemberAssigned,
    //         shipmentData.shipmentDetails.customerAuto
    //     );

    //     await shipment.creationOfAssignedShipment(
    //         shipmentData.shipmentDetails.sourceRef,
    //         shipmentData.shipmentDetails.pickup,
    //         shipmentData.shipmentDetails.dropOff,
    //         shipmentData.shipmentDetails.teamMemberAssigned,
    //         shipmentData.shipmentDetails.customerAuto
    //     );

    //     await shipment.selectAll();
    //     await shipment.bulkChangeStatus();
    //     await action.verifySuccessMessage('had their status changed to');

    //     //delete
    //     await shipment.selectAll();
    //     await shipment.bulkDelete();
    // });


    test('Export Shipments', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);
        const filePath = data.downloadShipmentsPath;

        await shipment.goToShipmentPage();

        //Creation of Shipments
        await shipment.creationOfAssignedShipment(
            shipmentData.shipmentSourceReference.sourceRef29,
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff,
            shipmentData.shipmentDetails.teamMemberAssigned,
            shipmentData.shipmentDetails.customerAuto
        );

        await shipment.creationOfAssignedShipment(
            shipmentData.shipmentSourceReference.sourceRef30,
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff,
            shipmentData.shipmentDetails.teamMemberAssigned,
            shipmentData.shipmentDetails.customerAuto
        );

        await action.reloadPage();//reload page

        await shipment.exportShipments(filePath); // Call the method

        // Verify the file exists after export
        await action.fileExists(filePath);

        // Clean up by deleting the file after verification
        await action.deleteFile(filePath);

        //delete
        await shipment.selectSourceReferenceView();
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef29
        );
        await shipment.deleteShipment(
            shipmentData.shipmentSourceReference.sourceRef30
        );
    });



});
