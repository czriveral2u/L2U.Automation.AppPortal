const { test, expect } = require('@playwright/test');
const CommonAction = require('../pages/common.action.js'); 
const LoginPage = require('../pages/login.page.js'); 
const ProfilePage = require('../pages/profile.page.js');
const StopPage = require('../pages/stops.page.js');
const StopDetailsPage = require('../pages/stopDetails.page.js');

const data  = require('../data/test-data.json');
const stopData  = require('../data/stops-data.json');

test.describe("Stop Details Tests", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page); 
    const action = new CommonAction(page); 

    await action.navigateToApp(); //Open App Portal
    await loginPage.login(data.teamOwner.email, data.teamOwner.password); //Login to App portal
    await action.fixedMenuBar();
  });
        test('Adding, Updating and Deleting of Charge', async ({ page }) => {
            const stop = new StopPage(page);
            const action = new CommonAction(page);

            await stop.goToStopPage();
            await stop.creationOfStopAssigned(
                stopData.stopDetails.sourceRef
            );

            await stop.selectSourceReferenceView();  // Switch to the source reference view
            const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
            await stop.selectStop(stopData.stopDetails.sourceRef); // Trigger the popup (new tab)
            const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab
      
            // Verify that the new tab is the correct page
            console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
            await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab

            //Initialize newpage
            const stopDetails = await action.waitForNewTabAndCreatePage(page2, StopDetailsPage, 60000);
            const action2 = await action.waitForNewTabAndCreatePage(page2, CommonAction, 60000);

            //ADD charge value
            await stopDetails.clickAddCharge();
            await stopDetails.fillUpChargeValue(
                stopData.stopDetailsPage.chargeDescription,
                stopData.stopDetailsPage.chargeAmount
            );
            await action2.verifySuccessMessage('Charged added!')
            await action2.checkRowValue(stopData.stopDetailsPage.chargeDescription);
            await action2.checkRowValue(stopData.stopDetailsPage.chargeAmount);

            //EDIT Charge value
            await stopDetails.clickEditCharge();
            await stopDetails.editChargeValue(
                stopData.stopDetailsPage.newChargeAmount
            );
            await action2.verifySuccessMessage('Charged added!')
            await action2.checkRowValue(stopData.stopDetailsPage.newChargeAmount);
            
            //DELETE Charge value
            await stopDetails.clickDeleteCharge();
            await action2.verifySuccessMessage('Charge was deleted!')
            await action2.checkRowValueNotVisible(stopData.stopDetailsPage.newChargeAmount);

            //cleanUp
            await action.switchBackTab(page);
            await stop.selectAll();
            await stop.bulkDelete();
        });

        test('Adding, Updating and Deleting of Cost', async ({ page }) => {
            const stop = new StopPage(page);
            const action = new CommonAction(page);

            await stop.goToStopPage();
            await stop.creationOfStopAssigned(
                stopData.stopDetails.sourceRef
            );

            await stop.selectSourceReferenceView();  // Switch to the source reference view
            const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
            await stop.selectStop(stopData.stopDetails.sourceRef); // Trigger the popup (new tab)
            const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab
      
            // Verify that the new tab is the correct page
            console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
            await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab

            //Initialize newpage
            const stopDetails = await action.waitForNewTabAndCreatePage(page2, StopDetailsPage, 60000);
            const action2 = await action.waitForNewTabAndCreatePage(page2, CommonAction, 60000);

            //ADD Cost value
            await stopDetails.clickAddCost();
            await stopDetails.fillUpCostValue(
                stopData.stopDetailsPage.costDescription,
                stopData.stopDetailsPage.costAmount
            );
            await action2.verifySuccessMessage('Cost added!')
            await action2.checkRowValue(stopData.stopDetailsPage.costDescription);
            await action2.checkRowValue(stopData.stopDetailsPage.costAmount);

            //EDIT Cost value
            await stopDetails.clickEditCost();
            await stopDetails.editCostValue(
                stopData.stopDetailsPage.newCostAmount
            );
            await action2.verifySuccessMessage('Cost added!')
            await action2.checkRowValue(stopData.stopDetailsPage.newCostAmount);
            
            //DELETE Cost value
            await stopDetails.clickDeleteCost();
            await action2.verifySuccessMessage('Cost was deleted!')
            await action2.checkRowValueNotVisible(stopData.stopDetailsPage.newCostAmount);

            //cleanUp
            await action.switchBackTab(page);
            await stop.selectAll();
            await stop.bulkDelete();
        });

        test('Add Stop Notes', async ({ page }) => {
            const stop = new StopPage(page);
            const action = new CommonAction(page);

            await stop.goToStopPage();
            await stop.creationOfStopAssigned(
                stopData.stopDetails.sourceRef
            );

            await stop.selectSourceReferenceView();  // Switch to the source reference view
            const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
            await stop.selectStop(stopData.stopDetails.sourceRef); // Trigger the popup (new tab)
            const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab
      
            // Verify that the new tab is the correct page
            console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
            await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab

            //Initialize newpage
            const stopDetails = await action.waitForNewTabAndCreatePage(page2, StopDetailsPage, 60000);
            const action2 = await action.waitForNewTabAndCreatePage(page2, CommonAction, 60000);

            //ADD Notes value
            await stopDetails.clickAddNote();
            await stopDetails.fillUpNote(
                stopData.stopDetailsPage.notes
            );
            await action2.verifySuccessMessage('Successfully added note.');
            await action2.checkBodyValue(stopData.stopDetailsPage.notes);

            //cleanUp
            await action.switchBackTab(page);
            await stop.selectAll();
            await stop.bulkDelete();
        });

        test('Adding, Updating and Deleting of Item', async ({ page }) => {
            const stop = new StopPage(page);
            const action = new CommonAction(page);

            await stop.goToStopPage();
            await stop.creationOfStopAssigned(
                stopData.stopDetails.sourceRef
            );

            await stop.selectSourceReferenceView();  // Switch to the source reference view
            const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
            await stop.selectStop(stopData.stopDetails.sourceRef); // Trigger the popup (new tab)
            const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab
      
            // Verify that the new tab is the correct page
            console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
            await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab

            //Initialize newpage
            const stopDetails = await action.waitForNewTabAndCreatePage(page2, StopDetailsPage, 60000);
            const action2 = await action.waitForNewTabAndCreatePage(page2, CommonAction, 60000);

            //ADD Item value
            await stopDetails.clickAddItem();
            await stopDetails.fillUpItemValue(
                stopData.stopDetailsPage.itemBarcode,
                stopData.stopDetailsPage.itemDescription
            );
            await action2.verifySuccessMessage('Item added!')
            await action2.checkRowValue(stopData.stopDetailsPage.itemBarcode);
            await action2.checkRowValue(stopData.stopDetailsPage.itemDescription);

            //EDIT Item value
            await stopDetails.clickEditItem();
            await stopDetails.editItemValue(
                stopData.stopDetailsPage.newItemBarcode,
                stopData.stopDetailsPage.newItemDescription,
            );
            await action2.verifySuccessMessage('Item updated!')
            await action2.checkRowValue(stopData.stopDetailsPage.newItemBarcode);
            await action2.checkRowValue(stopData.stopDetailsPage.newItemDescription);
            
            //DELETE Item value
            await stopDetails.clickDeleteItem();
            await action2.verifySuccessMessage('Item deleted!')
            await action2.checkRowValueNotVisible(stopData.stopDetailsPage.newItemBarcode);

            //cleanUp
            await action.switchBackTab(page);
            await stop.selectAll();
            await stop.bulkDelete();
        });

        test('Adding and Deleting of Service', async ({ page }) => {
            const stop = new StopPage(page);
            const action = new CommonAction(page);

            await stop.goToStopPage();
            await stop.creationOfStopAssigned(
                stopData.stopDetails.sourceRef
            );

            await stop.selectSourceReferenceView();  // Switch to the source reference view
            const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
            await stop.selectStop(stopData.stopDetails.sourceRef); // Trigger the popup (new tab)
            const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab
      
            // Verify that the new tab is the correct page
            console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
            await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab

            //Initialize newpage
            const stopDetails = await action.waitForNewTabAndCreatePage(page2, StopDetailsPage, 60000);
            const action2 = await action.waitForNewTabAndCreatePage(page2, CommonAction, 60000);

            //ADD Service value
            await stopDetails.clickAddService();
            await stopDetails.fillUpServiceValue(
                stopData.stopDetailsPage.servicePackage,
                stopData.stopDetailsPage.serviceDescription,
                stopData.stopDetailsPage.serviceQuantity
            );
            await action2.verifySuccessMessage('Line added!')
            await action2.checkRowValue(stopData.stopDetailsPage.serviceDescription);
            await action2.checkRowValue(stopData.stopDetailsPage.serviceQuantity);

            //DELETE Service value
            await stopDetails.clickDeleteService();
            await action2.verifySuccessMessage('Line deleted!')
            await action2.checkRowValueNotVisible(stopData.stopDetailsPage.serviceDescription);

            //cleanUp
            await action.switchBackTab(page);
            await stop.selectAll();
            await stop.bulkDelete();
        });

        test.only('Viewing in Stops details', async ({ page }) => {
            const stop = new StopPage(page);
            const action = new CommonAction(page);
      
            await stop.openAddStop(); //Open stop form
            await stop.selectTeamRegion(
              stopData.stopDetails.teamRegion
            );
            await stop.selectTeamMember(
              stopData.stopDetails.teamMemberAssigned
            ); //select a driver
            await stop.fillUpSourceReference(
              stopData.stopDetails.sourceRef
            ); // input source ref
            await stop.fillUpAutoCustomerDetails(
              stopData.stopDetails.customerAuto
            ); //input customer details
            await stop.fillUpLoadDetails(
              stopData.stopDetails.quantity, 
              stopData.stopDetails.volume, 
              stopData.stopDetails.weight, 
              stopData.stopDetails.length, 
              stopData.stopDetails.width, 
              stopData.stopDetails.height
            ); // fill up load details
            await stop.selectSkill(
              stopData.stopDetails.skill
            );
            await stop.fillUpNotes(
              stopData.stopDetails.notes
            );
            await stop.fillUpCustomField(
              stopData.stopDetails.customField
            );
            await stop.fillUpRun(
              stopData.stopDetails.run
            );
            await stop.selectTime(
                stopData.stopDetails.appntTime
            ); //select a driver
            await stop.createStop(); //click create button  
            
            await stop.selectSourceReferenceView();  // Switch to the source reference view
            const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
            await stop.selectStop(stopData.stopDetails.sourceRef); // Trigger the popup (new tab)
            const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab
      
            // Verify that the new tab is the correct page
            console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
            await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab

            //Initialize newpage
            const stopDetails = await action.waitForNewTabAndCreatePage(page2, StopDetailsPage, 60000);
            const action2 = await action.waitForNewTabAndCreatePage(page2, CommonAction, 60000);

            
            await action2.checkBodyValue(stopData.stopDetails.teamRegion); //Verify Team Region
            await action2.checkBodyValue(stopData.stopDetails.teamMemberAssigned); //Verify Team Member
            await action2.checkBodyValue(stopData.stopDetails.customerAuto); //Verify Customer Name

            await action2.checkBodyValue(stopData.stopDetails.quantity + ' pcs'); //Verify Quantity
            await action2.checkBodyValue(stopData.stopDetails.volume + ' l'); //Verify Volume
            await action2.checkBodyValue(stopData.stopDetails.weight + ' kg'); //Verify Weight
            await action2.checkBodyValue(stopData.stopDetails.length + ' cm'); //Verify Length
            await action2.checkBodyValue(stopData.stopDetails.width + ' cm'); //Verify Width
            await action2.checkBodyValue(stopData.stopDetails.height + ' cm'); //Verify Height

            
            await action2.checkBodyValue(stopData.stopDetails.skill); //Verify Skill
            await action2.checkBodyValue(stopData.stopDetails.notes); //Verify Notes
            await action2.checkBodyValue(stopData.stopDetails.customField); //Verify Custom Field
            //await action2.checkBodyValue(stopData.stopDetails.appntTime); //Verify Appoint Time

            await stopDetails.verifyETA(); //Verify ETA is visible

            //cleanUp
            await action.switchBackTab(page);
            await stop.selectAll();
            await stop.bulkDelete();
          });

          test('Downloading of Labels', async ({ page }) => {
            const stop = new StopPage(page);
            const action = new CommonAction(page);

            await stop.goToStopPage();
            await stop.creationOfStopAssigned(
                stopData.stopDetails.sourceRef
            );

            await stop.selectSourceReferenceView();  // Switch to the source reference view
            const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
            await stop.selectStop(stopData.stopDetails.sourceRef); // Trigger the popup (new tab)
            const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab
      
            // Verify that the new tab is the correct page
            console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
            await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab

            //Initialize newpage
            const stopDetails = await action.waitForNewTabAndCreatePage(page2, StopDetailsPage, 60000);
            const action2 = await action.waitForNewTabAndCreatePage(page2, CommonAction, 60000);

            //Download labesl
            const page3Promise = action.waitForPopupAnother(page2); // Set up the listener for the popup event
            await stopDetails.clickDownloadLabels(); // Trigger the popup (new tab)
            const page3 = await action.getNewTabReference(page3Promise);

            // Verify that the new tab is the correct page
            console.log("Popup opened:", page3.url()); // Optional log for the new tab URL
            await action.verifyNewTabURL(page3, 'blob:https://app-test.locate2u.com/');  // Verify correct URL in the new tab

            //cleanUp
            await action.switchBackTab(page);
            await stop.selectAll();
            await stop.bulkDelete();
        });

        test('Downloading of Proof of Collection PDF', async ({ page }) => {
            const stop = new StopPage(page);
            const action = new CommonAction(page);
            const filePath = data.downloadStopsPath;

            await stop.goToStopPage();
            await stop.creationOfStopAssigned(
                stopData.stopDetails.sourceRef
            );

            await stop.selectSourceReferenceView();  // Switch to the source reference view
            await stop.changeStatusStop(
                stopData.stopDetails.sourceRef
              );
            const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
            await stop.selectStop(stopData.stopDetails.sourceRef); // Trigger the popup (new tab)
            const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab
      
            // Verify that the new tab is the correct page
            console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
            await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab

            //Initialize newpage
            const stopDetails = await action.waitForNewTabAndCreatePage(page2, StopDetailsPage, 60000);
            const action2 = await action.waitForNewTabAndCreatePage(page2, CommonAction, 60000);

            //Download labesl
            const page3Promise = action.waitForPopupAnother(page2); // Set up the listener for the popup event
            await stopDetails.clickDownloadPOD(); // Trigger the popup (new tab)
            const page3 = await action.getNewTabReference(page3Promise);

            // Verify that the new tab is the correct page
            console.log("Popup opened:", page3.url()); // Optional log for the new tab URL
            await action.verifyNewTabURL(page3, 'blob:https://app-test.locate2u.com/');  // Verify correct URL in the new tab

            //await action2.downloadPDF(filePath);

            //cleanUp
            await action.switchBackTab(page);
            await stop.selectAll();
            await stop.bulkDelete();
        });
});