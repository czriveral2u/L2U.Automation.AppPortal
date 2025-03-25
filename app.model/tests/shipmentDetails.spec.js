const { test, expect } = require('@playwright/test');
const CommonAction = require('../pages/common.action.js');
const LoginPage = require('../pages/login.page.js');
const ProfilePage = require('../pages/profile.page.js');
const ShipmentsPage = require('../pages/shipments.page.js');
const ShipmentDetailsPage = require('../pages/shipmentDetails.page.js');

const data = require('../data/test-data.json');
const shipmentData = require('../data/shipment-data.json');

test.describe("Shipment Details Tests", () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        const action = new CommonAction(page);

        await action.navigateToApp(); // Open App Portal
        await loginPage.login(data.teamOwner.email, data.teamOwner.password); // Login to App portal
        await action.fixedMenuBar();
    });

    test('Adding, Updating and Deleting of Charge', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.goToShipmentPage();
        await shipment.creationOfAssignedShipment(
            shipmentData.shipmentDetailsSourceReference.sourceRef1,
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff,
            shipmentData.shipmentDetails.teamMemberAssigned,
            shipmentData.shipmentDetails.customerAuto
        );

        await shipment.selectSourceReferenceView(); // Switch to the source reference view
        const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
        await shipment.selectShipment(shipmentData.shipmentDetailsSourceReference.sourceRef1); // Trigger the popup (new tab)
        const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page2, '/shipments/details/'); // Verify correct URL in the new tab

        // Initialize new page
        const shipmentDetails = await action.waitForNewTabAndCreatePage(page2, ShipmentDetailsPage, 60000);
        const action2 = await action.waitForNewTabAndCreatePage(page2, CommonAction, 60000);

        // ADD charge value
        await shipmentDetails.clickAddCharge();
        await shipmentDetails.fillUpChargeValue(
            shipmentData.shipmentDetailsPage.chargeDescription,
            shipmentData.shipmentDetailsPage.chargeAmount
        );
        await action2.verifySuccessMessage('added!'); //This should be updated to 'Charge added!'
        await action2.checkRowValue(shipmentData.shipmentDetailsPage.chargeDescription);
        await action2.checkRowValue(shipmentData.shipmentDetailsPage.chargeAmount);

        // EDIT Charge value
        await shipmentDetails.clickEditCharge();
        await shipmentDetails.editChargeValue(
            shipmentData.shipmentDetailsPage.newChargeAmount
        );
        await action2.verifySuccessMessage('added!'); //This should be updated to 'Charge updated!'
        await action2.checkRowValue(shipmentData.shipmentDetailsPage.newChargeAmount);

        // DELETE Charge value
        await shipmentDetails.clickDeleteCharge();
        await action2.verifySuccessMessage('Charge was deleted!');
        await action2.checkRowValueNotVisible(shipmentData.shipmentDetailsPage.newChargeAmount);

        // Clean-up
        await action.switchBackTab(page);
        await shipment.deleteShipment(
            shipmentData.shipmentDetailsSourceReference.sourceRef1
        );
    });

    test('Adding, Updating and Deleting of Cost', async ({ page }) => {
        const shipment = new ShipmentsPage(page); // Use ShipmentsPage
        const action = new CommonAction(page);

        // Navigate to the shipment page and create a new assigned shipment
        await shipment.goToShipmentPage();
        await shipment.creationOfAssignedShipment(
            shipmentData.shipmentDetailsSourceReference.sourceRef2,
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff,
            shipmentData.shipmentDetails.teamMemberAssigned,
            shipmentData.shipmentDetails.customerAuto
        );

        await shipment.selectSourceReferenceView(); // Switch to the source reference view
        const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
        await shipment.selectShipment(shipmentData.shipmentDetailsSourceReference.sourceRef2); // Trigger the popup (new tab)
        const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page2, '/shipments/details/'); // Update to the correct URL for shipment details

        // Initialize new page
        const shipmentDetails = await action.waitForNewTabAndCreatePage(page2, ShipmentDetailsPage, 60000); // Use ShipmentDetailsPage
        const action2 = await action.waitForNewTabAndCreatePage(page2, CommonAction, 60000);

        // ADD Cost value
        await shipmentDetails.clickAddCost(); // Use clickAddCost
        await shipmentDetails.fillUpCostValue(
            shipmentData.shipmentDetailsPage.costDescription, // Adapted to shipmentData
            shipmentData.shipmentDetailsPage.costAmount
        );
        await action2.verifySuccessMessage('Cost added!');
        await action2.checkRowValue(shipmentData.shipmentDetailsPage.costDescription); // Adapted to shipmentData
        await action2.checkRowValue(shipmentData.shipmentDetailsPage.costAmount);

        // EDIT Cost value
        await shipmentDetails.clickEditCost(); // Use clickEditCost
        await shipmentDetails.editCostValue(
            shipmentData.shipmentDetailsPage.newCostAmount // Adapted to shipmentData
        );
        await action2.verifySuccessMessage('Cost added!'); //This should be updated to 'Cost was deleted!'
        await action2.checkRowValue(shipmentData.shipmentDetailsPage.newCostAmount);

        // DELETE Cost value
        await shipmentDetails.clickDeleteCost(); // Use clickDeleteCost
        await action2.verifySuccessMessage('Cost was deleted!');
        await action2.checkRowValueNotVisible(shipmentData.shipmentDetailsPage.newCostAmount);

        // Clean-up
        await action.switchBackTab(page); // Switch back to the original tab
        await shipment.deleteShipment(
            shipmentData.shipmentDetailsSourceReference.sourceRef2
        );
    });

    test('Add Shipment Notes', async ({ page }) => {
        const shipment = new ShipmentsPage(page); // Use ShipmentsPage
        const action = new CommonAction(page);

        await shipment.goToShipmentPage();
        await shipment.creationOfAssignedShipment(
            shipmentData.shipmentDetailsSourceReference.sourceRef3,
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff,
            shipmentData.shipmentDetails.teamMemberAssigned,
            shipmentData.shipmentDetails.customerAuto
        );

        await shipment.selectSourceReferenceView();  // Switch to the source reference view
        const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
        await shipment.selectShipment(shipmentData.shipmentDetailsSourceReference.sourceRef3); // Trigger the popup (new tab)
        const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page2, '/shipments/details/');  // Verify correct URL in the new tab

        //Initialize newpage
        const shipmentDetails = await action.waitForNewTabAndCreatePage(page2, ShipmentDetailsPage, 60000);
        const action2 = await action.waitForNewTabAndCreatePage(page2, CommonAction, 60000);

        //ADD Notes value
        await shipmentDetails.clickAddNote();
        await shipmentDetails.fillUpNote(
            shipmentData.shipmentDetailsPage.notes
        );
        await action2.verifySuccessMessage('Successfully added note.');
        await action2.checkBodyValue(shipmentData.shipmentDetailsPage.notes);

        //cleanUp
        await action.switchBackTab(page);
        await shipment.deleteShipment(
            shipmentData.shipmentDetailsSourceReference.sourceRef3
        );
    });

    test('Adding, Updating and Deleting of Item', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.goToShipmentPage();
        await shipment.creationOfAssignedShipment(
            shipmentData.shipmentDetailsSourceReference.sourceRef4,
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff,
            shipmentData.shipmentDetails.teamMemberAssigned,
            shipmentData.shipmentDetails.customerAuto
        );

        await shipment.selectSourceReferenceView();  // Switch to the source reference view
        const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
        await shipment.selectShipment(shipmentData.shipmentDetailsSourceReference.sourceRef4); // Trigger the popup (new tab)
        const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page2, '/shipments/details/');  // Verify correct URL in the new tab

        //Initialize newpage
        const shipmentDetails = await action.waitForNewTabAndCreatePage(page2, ShipmentDetailsPage, 60000);
        const action2 = await action.waitForNewTabAndCreatePage(page2, CommonAction, 60000);

        //ADD Item value
        await shipmentDetails.clickAddItem();
        await shipmentDetails.fillUpItemValue(
            shipmentData.shipmentDetailsPage.itemBarcode,
            shipmentData.shipmentDetailsPage.itemDescription
        );
        await action2.verifySuccessMessage('Item added!')
        await action2.checkRowValue(shipmentData.shipmentDetailsPage.itemBarcode);
        await action2.checkRowValue(shipmentData.shipmentDetailsPage.itemDescription);

        //EDIT Item value
        await shipmentDetails.clickEditItem();
        await shipmentDetails.editItemValue(
            shipmentData.shipmentDetailsPage.newItemBarcode,
            shipmentData.shipmentDetailsPage.newItemDescription,
        );
        await action2.verifySuccessMessage('Item updated!')
        await action2.checkRowValue(shipmentData.shipmentDetailsPage.newItemBarcode);
        await action2.checkRowValue(shipmentData.shipmentDetailsPage.newItemDescription);

        //DELETE Item value
        await shipmentDetails.clickDeleteItem();
        await action2.verifySuccessMessage('Item is deleted!')
        await action2.checkRowValueNotVisible(shipmentData.shipmentDetailsPage.newItemBarcode);

        //cleanUp
        await action.switchBackTab(page);
        await shipment.deleteShipment(
            shipmentData.shipmentDetailsSourceReference.sourceRef4
        );
    });

    test('Downloading of Labels', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.goToShipmentPage();
        await shipment.creationOfAssignedShipment(
            shipmentData.shipmentDetailsSourceReference.sourceRef5,
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff,
            shipmentData.shipmentDetails.teamMemberAssigned,
            shipmentData.shipmentDetails.customerAuto
        );

        await shipment.selectSourceReferenceView();  // Switch to the source reference view
        const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
        await shipment.selectShipment(shipmentData.shipmentDetailsSourceReference.sourceRef5); // Trigger the popup (new tab)
        const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page2, '/shipments/details/');  // Verify correct URL in the new tab

        //Initialize newpage
        const shipmentDetails = await action.waitForNewTabAndCreatePage(page2, ShipmentDetailsPage, 60000);
        const action2 = await action.waitForNewTabAndCreatePage(page2, CommonAction, 60000);

        //Download label
        const page3Promise = action.waitForPopupAnother(page2); // Set up the listener for the popup event
        await shipmentDetails.clickDownloadLabels(); // Trigger the popup (new tab)
        const page3 = await action.getNewTabReference(page3Promise);

        // Verify that the new tab is the correct page
        console.log("Popup opened:", page3.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page3, 'blob:https://app-test.locate2u.com/');  // Verify correct URL in the new tab

        //cleanUp
        await action.switchBackTab(page);
        await shipment.deleteShipment(
            shipmentData.shipmentDetailsSourceReference.sourceRef5
        );
    });

    test('Downloading of Proof of Collection PDF', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);

        await shipment.goToShipmentPage();
        await shipment.creationOfAssignedShipment(
            shipmentData.shipmentDetailsSourceReference.sourceRef6,
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff,
            shipmentData.shipmentDetails.teamMemberAssigned,
            shipmentData.shipmentDetails.customerAuto
        );

        await shipment.selectSourceReferenceView();  // Switch to the source reference view
        const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
        await shipment.selectShipment(shipmentData.shipmentDetailsSourceReference.sourceRef6); // Trigger the popup (new tab)
        const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

        // Verify that the new tab is the correct page
        console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page2, '/shipments/details/');  // Verify correct URL in the new tab

        //Initialize newpage
        const shipmentDetails = await action.waitForNewTabAndCreatePage(page2, ShipmentDetailsPage, 60000);
        const action2 = await action.waitForNewTabAndCreatePage(page2, CommonAction, 60000);

        //Update status to Complete
        await shipmentDetails.changeStatusShipment(
            shipmentData.shipmentDetailsPage.newShipmentStatus
        );

        //Download POD
        const page3Promise = action.waitForPopupAnother(page2); // Set up the listener for the popup event
        await shipmentDetails.clickDownloadPOD(); // Trigger the popup (new tab)
        const page3 = await action.getNewTabReference(page3Promise);

        // Verify that the new tab is the correct page
        console.log("Popup opened:", page3.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page3, 'blob:https://app-test.locate2u.com/');  // Verify correct URL in the new tab

        //await action2.downloadPDF(filePath);

        //cleanUp
        await action.switchBackTab(page);
        await shipment.filterStatus("All");
        await shipment.deleteShipment(
            shipmentData.shipmentDetailsSourceReference.sourceRef6
        );
    });

    test('Viewing in Shipment details', async ({ page }) => {
        const shipment = new ShipmentsPage(page);
        const action = new CommonAction(page);
        await shipment.openAddShipments(); //Open Shipment form
        await shipment.selectTeamRegion(
            shipmentData.shipmentDetails.teamRegion
        );
        await shipment.selectTeamMember( //Select a driver
            shipmentData.shipmentDetails.teamMemberAssigned
        );
        await shipment.fillUpSourceReference( //Input source ref
            shipmentData.shipmentDetailsSourceReference.sourceRef7
        );
        await shipment.fillUpAddress( //Input PU and DO address
            shipmentData.shipmentDetails.pickup,
            shipmentData.shipmentDetails.dropOff
        )
        await shipment.fillUpAutoCustomerDetails(//Input customer details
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
        await shipment.selectSkill(
            shipmentData.shipmentDetails.skill
        );
        await shipment.fillUpNotes(
            shipmentData.shipmentDetails.notes
        );
        await shipment.fillUpCustomField(
            shipmentData.shipmentDetails.customField
        );
        await shipment.fillUpRun(
            shipmentData.shipmentDetails.run
        );
        // await shipment.selectTime(
        //     shipmentData.shipmentDetails.ApptTime
        // ); 
        await shipment.createShipment();
        await shipment.selectSourceReferenceView();  // Switch to the source reference view
        const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
        await shipment.selectShipment(shipmentData.shipmentDetailsSourceReference.sourceRef7); // Trigger the popup (new tab)
        const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab
        // Verify that the new tab is the correct page
        console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
        await action.verifyNewTabURL(page2, '/shipments/details/');  // Verify correct URL in the new tab
        //Initialize newpage
        const shipmentDetails = await action.waitForNewTabAndCreatePage(page2, ShipmentDetailsPage, 60000);
        const action2 = await action.waitForNewTabAndCreatePage(page2, CommonAction, 60000);
        await page.waitForTimeout(2000);
        await action2.checkBodyValue(shipmentData.shipmentDetails.teamRegion); //Verify Team Region
        await action2.checkBodyValue(shipmentData.shipmentDetails.teamMemberAssigned); //Verify Team Member
        await action2.checkBodyValue(shipmentData.shipmentDetails.pickup); //Verify PU
        await action2.checkBodyValue(shipmentData.shipmentDetails.dropOff); //Verify DO
        await action2.checkBodyValue(shipmentData.shipmentDetails.customerAuto); //Verify Customer Name
        await action2.checkBodyValue(shipmentData.shipmentDetails.quantity + ' pcs'); //Verify Quantity
        await action2.checkBodyValue(shipmentData.shipmentDetails.volume + ' l'); //Verify Volume
        await action2.checkBodyValue(shipmentData.shipmentDetails.weight + ' kg'); //Verify Weight
        await action2.checkBodyValue(shipmentData.shipmentDetails.length + ' cm'); //Verify Length
        await action2.checkBodyValue(shipmentData.shipmentDetails.width + ' cm'); //Verify Width
        await action2.checkBodyValue(shipmentData.shipmentDetails.height + ' cm'); //Verify Height
        await action2.checkBodyValue(shipmentData.shipmentDetails.skill); //Verify Skill
        await action2.checkBodyValue(shipmentData.shipmentDetails.notes); //Verify Notes
        await action2.checkBodyValue(shipmentData.shipmentDetails.customField); //Verify Custom Field
        //cleanUp
        await action.switchBackTab(page);
        await shipment.deleteShipment(
            shipmentData.shipmentDetailsSourceReference.sourceRef7
        );
    });



});
