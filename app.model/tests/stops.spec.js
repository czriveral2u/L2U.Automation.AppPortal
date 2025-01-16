const { test, expect } = require('@playwright/test');
const CommonAction = require('../pages/common.action.js'); 
const LoginPage = require('../pages/login.page.js');
const StopPage = require('../pages/stops.page.js');
const StopDetailsPage = require('../pages/stopDetails.page.js');
const TripPage = require('../pages/trips.page.js');

const data  = require('../data/test-data.json');
const stopData  = require('../data/stops-data.json');

test.describe("Stops Tests", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page); 
    const action = new CommonAction(page); 

    await action.navigateToApp(); //Open App Portal
    await loginPage.login(data.teamOwner.email, data.teamOwner.password); //Login to App portal
    await action.fixedMenuBar();
  });

    test('Create Assigned Current dated Stop', async ({ page }) => {
      const stop = new StopPage(page);
      const trip = new TripPage(page);

      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopAssignedDetails.teamMember
      ); //select a driver
      await stop.fillUpSourceReference(
        stopData.stopAssignedDetails.sourceRef
      ); // input source ref
      await stop.fillUpCustomerDetails(
        stopData.stopAssignedDetails.customerManual, 
        stopData.stopAssignedDetails.destination, 
        stopData.stopAssignedDetails.phone, 
        stopData.stopAssignedDetails.email
      ); //input customer details
      await stop.fillUpLoadDetails(
        stopData.stopAssignedDetails.quantity, 
        stopData.stopAssignedDetails.volume, 
        stopData.stopAssignedDetails.weight, 
        stopData.stopAssignedDetails.length, 
        stopData.stopAssignedDetails.width, 
        stopData.stopAssignedDetails.height
      ); // fill up load details
      await stop.createStop(); //click create button

      //Verify in Trip Page (to be continue)
      //await trip.checkStopsInTrip(stopData.stopAssignedDetails.teamMember1);
      //await trip.selectSourceReferenceView();
      //await trip.openStopDetails(data.stopDetails.sourceRef);

    });

    test('Create Unassigned Current dated Stops', async ({ page }) => {
      const stop = new StopPage(page); // Create an instance of LoginPage

      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopUnassignedDetails.teamMember
      ); //select a driver
      await stop.fillUpSourceReference(
        stopData.stopUnassignedDetails.sourceRef
      ); // input source ref
      await stop.fillUpCustomerDetails(
        stopData.stopUnassignedDetails.customerManual, 
        stopData.stopUnassignedDetails.destination, 
        stopData.stopUnassignedDetails.phone, 
        stopData.stopUnassignedDetails.email
      ); //input customer details
      await stop.fillUpLoadDetails(
        stopData.stopUnassignedDetails.quantity, 
        stopData.stopUnassignedDetails.volume, 
        stopData.stopUnassignedDetails.weight, 
        stopData.stopUnassignedDetails.length, 
        stopData.stopUnassignedDetails.width, 
        stopData.stopUnassignedDetails.height
      ); // fill up load details
      await stop.tickSelectDate(); //tick slect date  
      await stop.createStop(); //click create button

    });

    test('Creation of Stop with no trip date', async ({ page }) => {
      const stop = new StopPage(page); // Create an instance of LoginPage

      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopNoDateDetails.teamMember
      );
      await stop.fillUpSourceReference(
        stopData.stopNoDateDetails.sourceRef
      ); // input source ref
      await stop.fillUpCustomerDetails(
        stopData.stopNoDateDetails.customerManual, 
        stopData.stopNoDateDetails.destination, 
        stopData.stopNoDateDetails.phone, 
        stopData.stopNoDateDetails.email
      ); //input customer details
      await stop.fillUpLoadDetails(
        stopData.stopNoDateDetails.quantity, 
        stopData.stopNoDateDetails.volume, 
        stopData.stopNoDateDetails.weight, 
        stopData.stopNoDateDetails.length, 
        stopData.stopNoDateDetails.width, 
        stopData.stopNoDateDetails.height
      ); // fill up load details
      await stop.createStop(); //click create button

    });

    test('Create Assigned Future dated Stops', async ({ page }) => {
      const stop = new StopPage(page); // Create an instance of LoginPage
      const action = new CommonAction(page); 
  
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopFutureAssignedDetails.teamMember
      );
      await stop.fillUpSourceReference(
        stopData.stopFutureAssignedDetails.sourceRef
      ); // input source ref
      await stop.fillUpCustomerDetails(
        stopData.stopFutureAssignedDetails.customerManual, 
        stopData.stopFutureAssignedDetails.destination, 
        stopData.stopFutureAssignedDetails.phone, 
        stopData.stopFutureAssignedDetails.email
      ); //input customer details
      await stop.fillUpLoadDetails(
        stopData.stopFutureAssignedDetails.quantity, 
        stopData.stopFutureAssignedDetails.volume, 
        stopData.stopFutureAssignedDetails.weight, 
        stopData.stopFutureAssignedDetails.length, 
        stopData.stopFutureAssignedDetails.width, 
        stopData.stopFutureAssignedDetails.height
      ); // fill up load details
      let futureDate = await action.getFutureDate(); //get future date
      await stop.selectDate(futureDate.toString()); //select date  
      await stop.createStop(); //click create button
    });

    test('Create Unassigned Future Dated Stops', async ({ page }) => {
      const stop = new StopPage(page); // Create an instance of LoginPage
      const action = new CommonAction(page); 
  
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopFutureUnassignedDetails.teamMember
      );
      await stop.fillUpSourceReference(
        stopData.stopFutureUnassignedDetails.sourceRef
      ); // input source ref
      await stop.fillUpCustomerDetails(
        stopData.stopFutureUnassignedDetails.customerManual, 
        stopData.stopFutureUnassignedDetails.destination, 
        stopData.stopFutureUnassignedDetails.phone, 
        stopData.stopFutureUnassignedDetails.email
      ); //input customer details
      await stop.fillUpLoadDetails(
        stopData.stopFutureUnassignedDetails.quantity, 
        stopData.stopFutureUnassignedDetails.volume, 
        stopData.stopFutureUnassignedDetails.weight, 
        stopData.stopFutureUnassignedDetails.length, 
        stopData.stopFutureUnassignedDetails.width, 
        stopData.stopFutureUnassignedDetails.height
      ); // fill up load details
      await stop.tickSelectDate(); //tick select date  
      let futureDate = await action.getFutureDate(); //get future date
      await stop.selectDate(futureDate.toString()); //select date  
      await stop.createStop(); //click create button
    });

    test('Create Stops with autofill customer contact', async ({ page }) => {
      const stop = new StopPage(page); // Create an instance of LoginPage
  
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopAutoCustomer.teamMember
      );
      await stop.fillUpSourceReference(
        stopData.stopAutoCustomer.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopAutoCustomer.customerAuto
      ); //input customer details
      await stop.fillUpLoadDetails(
        stopData.stopAutoCustomer.quantity, 
        stopData.stopAutoCustomer.volume, 
        stopData.stopAutoCustomer.weight, 
        stopData.stopAutoCustomer.length, 
        stopData.stopAutoCustomer.width, 
        stopData.stopAutoCustomer.height
      ); // fill up load details
      await stop.createStop(); //click create button
    });

    test('Create Stops with Pickup Type', async ({ page }) => {
      const stop = new StopPage(page); // Create an instance of LoginPage
  
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopPickup.teamMember
      );
      await stop.selectStopType(
        stopData.stopPickup.stopType
      );
      await stop.fillUpSourceReference(
        stopData.stopPickup.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopPickup.customerAuto
      ); //input customer details
      await stop.fillUpLoadDetails(
        stopData.stopPickup.quantity, 
        stopData.stopPickup.volume, 
        stopData.stopPickup.weight, 
        stopData.stopPickup.length, 
        stopData.stopPickup.width, 
        stopData.stopPickup.height
      ); // fill up load details
      await stop.createStop(); //click create button
    });

    test('Create Stops with Drop Type', async ({ page }) => {
      const stop = new StopPage(page); // Create an instance of LoginPage
  
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDrop.teamMember
      );
      await stop.selectStopType(
        stopData.stopDrop.stopType
      );
      await stop.fillUpSourceReference(
        stopData.stopDrop.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopDrop.customerAuto
      ); //input customer details
      await stop.fillUpLoadDetails(
        stopData.stopDrop.quantity, 
        stopData.stopDrop.volume, 
        stopData.stopDrop.weight, 
        stopData.stopDrop.length, 
        stopData.stopDrop.width, 
        stopData.stopDrop.height
      ); // fill up load details
      await stop.createStop(); //click create button
    });

    test('Updating of Stop from current to future', async ({ page }) => {
      const stop = new StopPage(page); // Create an instance of LoginPage
      const action = new CommonAction(page); 
  
      //precondition
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopCurrentToFuture.teamMember
      );
      await stop.fillUpSourceReference(
        stopData.stopCurrentToFuture.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopCurrentToFuture.customerAuto
      ); //input customer details
      await stop.createStop(); //click create button

      //Update Stop Details
      await stop.selectSourceReferenceView();
      await stop.editStop(stopData.stopCurrentToFuture.sourceRef);
      let futureDate = await action.getFutureDate(); //get future date
      await stop.selectDate(futureDate.toString()); //select date
      await stop.updateStop(); //click update button  
    });

    test('Updating of Stop from future to current', async ({ page }) => {
      const stop = new StopPage(page); // Create an instance of LoginPage
      const action = new CommonAction(page); 
  
      //precondition
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopFutureToCurrent.teamMember
      );
      await stop.fillUpSourceReference(
        stopData.stopFutureToCurrent.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopFutureToCurrent.customerAuto
      ); //input customer details
      let futureDate = await action.getFutureDate(); //get future date
      await stop.selectDate(futureDate.toString()); //select date  
      await stop.createStop(); //click create button


      //Update Stop Details
      await stop.selectSourceReferenceView();
      await stop.editStop(stopData.stopFutureToCurrent.sourceRef);
      let currentDate = await action.getCurrentDate(); //get future date
      await stop.selectDate(currentDate.toString()); //select date
      await stop.updateStop(); //click update button  
    });

    test('Updating customer contact details and destination', async ({ page }) => {
      const stop = new StopPage(page);
  
      //precondition
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.updateCustomer.teamMember
      );
      await stop.fillUpSourceReference(
        stopData.updateCustomer.sourceRef
      ); // input source ref
      await stop.fillUpCustomerDetails(
        stopData.updateCustomer.customerManual, 
        stopData.updateCustomer.destination, 
        stopData.updateCustomer.phone, 
        stopData.updateCustomer.email
      ); //input customer details
      await stop.createStop(); //click create button

      //Update Stop Details
      await stop.selectSourceReferenceView();
      await stop.editStop(stopData.updateCustomer.sourceRef);
      await stop.fillUpCustomerDetails(
        stopData.updateCustomer.newCustomerManual, 
        stopData.updateCustomer.newDestination, 
        stopData.updateCustomer.newPhone, 
        stopData.updateCustomer.newEmail
      ); //input customer details
      await stop.updateStop(); //click update button  
    });

    test('Updating Load of a Stop', async ({ page }) => {
      const stop = new StopPage(page);
  
      //precondition
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.updateLoad.teamMember
      );
      await stop.fillUpSourceReference(
        stopData.updateLoad.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.updateLoad.customerAuto
      ); //input customer details
      await stop.fillUpLoadDetails(
        stopData.updateLoad.quantity, 
        stopData.updateLoad.volume, 
        stopData.updateLoad.weight, 
        stopData.updateLoad.length, 
        stopData.updateLoad.width, 
        stopData.updateLoad.height
      ); // fill up load details
      await stop.createStop(); //click create button

      //Update Stop Details
      await stop.selectSourceReferenceView();
      await stop.editStop(stopData.updateLoad.sourceRef);
      await stop.fillUpLoadDetails(
        stopData.updateLoad.newQuantity, 
        stopData.updateLoad.newVolume, 
        stopData.updateLoad.newVolume, 
        stopData.updateLoad.newLength, 
        stopData.updateLoad.newWidth, 
        stopData.updateLoad.newHeight
      ); // fill up load details
      await stop.updateStop(); //click update button  
    });

    test('Updating Skills,Notes, Run, Custom fields of a Stop', async ({ page }) => {
      const stop = new StopPage(page);
  
      //precondition
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.updateOtherField.teamMember
      );
      await stop.fillUpSourceReference(
        stopData.updateOtherField.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.updateOtherField.customerAuto
      ); //input customer details
      await stop.selectSkill(
        stopData.updateOtherField.skill
      );
      await stop.fillUpNotes(
        stopData.updateOtherField.notes
      );
      await stop.fillUpCustomField(
        stopData.updateOtherField.customField
      );
      await stop.fillUpRun(
        stopData.updateOtherField.run
      );
      await stop.createStop(); //click create button

      //Update Stop Details
      await stop.selectSourceReferenceView();
      await stop.editStop(stopData.updateOtherField.sourceRef);
      await stop.selectSkill(
        stopData.updateOtherField.newSkill
      );
      await stop.fillUpNotes(
        stopData.updateOtherField.newNotes
      );
      await stop.fillUpCustomField(
        stopData.updateOtherField.newCustomField
      );
      await stop.fillUpRun(
        stopData.updateOtherField.newRun
      );
      await stop.updateStop(); //click update button  
    });

    test('Updating the team member of a Stop - Assigned to Unassigned', async ({ page }) => {
      const stop = new StopPage(page);

      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopAssignedToUnassigned.teamMember
      ); //select a driver
      await stop.fillUpSourceReference(
        stopData.stopAssignedToUnassigned.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopAssignedToUnassigned.customerAuto
      ); //input customer details
      await stop.createStop(); //click create button

      //Update Stop Details
      await stop.selectSourceReferenceView();
      await stop.editStop(stopData.stopAssignedToUnassigned.sourceRef);
      await stop.selectTeamMember(
        stopData.stopAssignedToUnassigned.newTeamMember
      );
      await stop.updateStop(); //click update button  

    });

    test('Updating the team member of a Stop - Assigned to Another driver', async ({ page }) => {
      const stop = new StopPage(page);

      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopAssignedToAnother.teamMember
      ); //select a driver
      await stop.fillUpSourceReference(
        stopData.stopAssignedToAnother.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopAssignedToAnother.customerAuto
      ); //input customer details
      await stop.createStop(); //click create button

      //Update Stop Details
      await stop.selectSourceReferenceView();
      await stop.editStop(stopData.stopAssignedToAnother.sourceRef);
      await stop.selectTeamMember(
        stopData.stopAssignedToAnother.newTeamMember
      );
      await stop.updateStop(); //click update button  

    });

    test('Updating the Team Region of a Stop', async ({ page }) => {
      const stop = new StopPage(page);

      await stop.openAddStop(); //Open stop form
      await stop.selectTeamRegion(
        stopData.stopTeamRegion.teamRegion
      );
      await stop.selectTeamMember(
        stopData.stopTeamRegion.teamMember
      ); //select a driver
      await stop.fillUpSourceReference(
        stopData.stopTeamRegion.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopTeamRegion.customerAuto
      ); //input customer details
      await stop.createStop(); //click create button

      //Update Stop Details
      await stop.selectSourceReferenceView();
      await stop.editStop(stopData.stopTeamRegion.sourceRef);
      await stop.selectTeamRegion(
        stopData.stopTeamRegion.newTeamRegion
      );
      await stop.updateStop(); //click update button  

    });

    test('Updating the appointment time of a Stop', async ({ page }) => {
      const stop = new StopPage(page);

      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopUpdateTime.teamMember
      ); //select a driver
      await stop.fillUpSourceReference(
        stopData.stopUpdateTime.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopUpdateTime.customerAuto
      ); //input customer details
      await stop.selectTime(
        stopData.stopUpdateTime.appntTime
      ); //select a driver
      await stop.createStop(); //click create button

      //Update Stop Details
      await stop.selectSourceReferenceView();
      await stop.editStop(stopData.stopUpdateTime.sourceRef);
      await stop.selectTime(
        stopData.stopUpdateTime.newAppntTime
      ); //select a driver
      await stop.updateStop(); //click update button  

    });

    test('Create Tracking Link for Future-Dated Unassigned Stop', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.trackFutureUnassigned.teamMember
      ); //select a driver
      await stop.fillUpSourceReference(
        stopData.trackFutureUnassigned.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.trackFutureUnassigned.customerAuto
      ); //input customer details
      await stop.tickSelectDate(); //tick select date  
      let futureDate = await action.getFutureDate(); //get future date
      await stop.selectDate(futureDate.toString()); //select date  
      await stop.createStop();

      // Selecting the future date
      await stop.selectSourceReferenceView();  // Switch to the source reference view
      const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
      await stop.selectStop(stopData.trackFutureUnassigned.sourceRef); // Trigger the popup (new tab)
      const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

      // Verify that the new tab is the correct page
      console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
      await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab
      const newStop = await action.waitForNewTabAndCreatePage(page2, StopPage, 60000);
      await newStop.createTrackingLink();
      await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab
    });

    test('Create Tracking Link for Future-Dated Assigned Stop', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.trackFutureAssigned.teamMember
      ); //select a driver
      await stop.fillUpSourceReference(
        stopData.trackFutureAssigned.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.trackFutureAssigned.customerAuto
      ); //input customer details
      let futureDate = await action.getFutureDate(); //get future date
      await stop.selectDate(futureDate.toString()); //select date  
      await stop.createStop();

      // Selecting the future date
      await stop.selectSourceReferenceView();  // Switch to the source reference view
      const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
      await stop.selectStop(stopData.trackFutureAssigned.sourceRef); // Trigger the popup (new tab)
      const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

      // Verify that the new tab is the correct page
      console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
      await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab
      const newStop = await action.waitForNewTabAndCreatePage(page2, StopPage, 60000);
      await newStop.createTrackingLink();
      await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab
    });

    test('Create Tracking Link for Current-Dated Unassigned Stop', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.trackCurrentUnassigned.teamMember
      ); //select a driver
      await stop.fillUpSourceReference(
        stopData.trackCurrentUnassigned.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.trackCurrentUnassigned.customerAuto
      ); //input customer details
      await stop.tickSelectDate(); //tick select date  
      await stop.createStop();

      // Selecting the future date
      await stop.selectSourceReferenceView();  // Switch to the source reference view
      const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
      await stop.selectStop(stopData.trackCurrentUnassigned.sourceRef); // Trigger the popup (new tab)
      const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

      // Verify that the new tab is the correct page
      console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
      await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab
      const newStop = await action.waitForNewTabAndCreatePage(page2, StopPage, 60000);
      await newStop.createTrackingLink();
      await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab
    });

    test('Create Tracking Link for Current-Dated Assigned Stop', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.trackCurrentAssigned.teamMember
      ); //select a driver
      await stop.fillUpSourceReference(
        stopData.trackCurrentAssigned.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.trackCurrentAssigned.customerAuto
      ); //input customer details
      await stop.createStop();

      // Selecting the future date
      await stop.selectSourceReferenceView();  // Switch to the source reference view
      const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
      await stop.selectStop(stopData.trackCurrentAssigned.sourceRef); // Trigger the popup (new tab)
      const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

      // Verify that the new tab is the correct page
      console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
      await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab
      const newStop = await action.waitForNewTabAndCreatePage(page2, StopPage, 60000);
      await newStop.createTrackingLink();
      await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab
    });

    test('Export Stops', async ({ page }) => {
      const stop = new StopPage(page);

      await stop.exportStops(data.downloadStopsPath); // Call the method
      
      //add additional verification logic here if needed
    });

    test('Bulk deletion of Stops', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.goToStopPage();
      await stop.creationOfStop(
        stopData.stopCreate.sourceRef
      );

      await stop.selectAll();
      await stop.bulkDelete();
      await action.verifySuccessMessage('stops have been deleted!');

    });

    test('Single deletion of Stops', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.goToStopPage();
      await stop.creationOfStop(
        stopData.stopCreate.sourceRef
      );

      //Delete
      await stop.selectSourceReferenceView(); 
      await stop.deleteStop(
        stopData.stopCreate.sourceRef
      );
      await action.verifySuccessMessage('Stop was deleted!');

    });

    test('Bulk reassigning of Stops', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.goToStopPage();
      await stop.creationOfStop(
        stopData.bulkAssign.sourceRef
      );
      await stop.creationOfStop(
        stopData.bulkAssign.sourceRef
      );

      await stop.selectAll();
      await stop.bulkAssign();
      await action.verifySuccessMessage('have been assigned to');

      //delete
      await stop.selectAll();
      await stop.bulkDelete();
      await action.verifySuccessMessage('stops have been deleted!');
    });

    test('Single reassigning of Stops', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.goToStopPage();
      await stop.creationOfStop(
        stopData.singleAssign.sourceRef
      );
      //ReAssigned
      await stop.selectSourceReferenceView(); 
      await stop.reassignedStop(
        stopData.singleAssign.sourceRef
      );
      await action.verifySuccessMessage('Stop was assigned to');

      //delete
      await stop.selectAll();
      await stop.bulkDelete();
      await action.verifySuccessMessage('stops have been deleted!');
    });

    test('Bulk Changing of Stop statuses', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.goToStopPage();
      await stop.creationOfStopAssigned(
        stopData.bulkChangeStatus.sourceRef
      );
      await stop.creationOfStopAssigned(
        stopData.bulkChangeStatus.sourceRef
      );

      await stop.selectAll();
      await stop.bulkChangeStatus();
      await action.verifySuccessMessage('had their status changed to');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();
      await action.verifySuccessMessage('stops have been deleted!');
    });

    test('Single Changing of Stop statuses', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.goToStopPage();
      await stop.creationOfStopAssigned(
        stopData.singleChangeStatus.sourceRef
      );

      //change status
      await stop.selectSourceReferenceView(); 
      await stop.changeStatusStop(
        stopData.singleChangeStatus.sourceRef
      );
      await action.verifySuccessMessage('Stop status was changed to');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();
      await action.verifySuccessMessage('stops have been deleted!');
    });

});