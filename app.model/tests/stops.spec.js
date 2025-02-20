const { test, expect } = require('@playwright/test');
const CommonAction = require('../pages/common.action.js'); 
const LoginPage = require('../pages/login.page.js');
const StopPage = require('../pages/stops.page.js');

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
      const action = new CommonAction(page);

      await stop.openAddStop(); //Open stop form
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
      await stop.createStop(); //click create button
      await action.verifySuccessMessage('Successfully created a stop');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Create Unassigned Current dated Stops', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberUnassigned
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
      await stop.tickSelectDate(); //tick slect date  
      await stop.createStop(); //click create button
      await action.verifySuccessMessage('Successfully created a stop');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();

    });

    test('Creation of Stop with no trip date', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberUnassigned
      );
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
      await stop.createStop(); //click create button
      await action.verifySuccessMessage('Successfully created a stop');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();

    });

    test('Create Assigned Future dated Stops', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page); 
  
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberAssigned
      );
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
      let futureDate = await action.getFutureDate(); //get future date
      await stop.selectDate(futureDate.toString()); //select date  
      await stop.createStop(); //click create button
      await action.verifySuccessMessage('Successfully created a stop');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Create Unassigned Future Dated Stops', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page); 
  
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberUnassigned
      );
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
      await stop.tickSelectDate(); //tick select date  
      let futureDate = await action.getFutureDate(); //get future date
      await stop.selectDate(futureDate.toString()); //select date  
      await stop.createStop(); //click create button
      await action.verifySuccessMessage('Successfully created a stop');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Create Stops with autofill customer contact', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page); 
  
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberAssigned
      );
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
      await stop.createStop(); //click create button
      await action.verifySuccessMessage('Successfully created a stop');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Create Stops with Pickup Type', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page); 
  
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberAssigned
      );
      await stop.selectStopType(
        stopData.stopDetails.stopTypePickUp
      );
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
      await stop.createStop(); //click create button
      await action.verifySuccessMessage('Successfully created a stop');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Create Stops with Drop Type', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page); 
  
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberAssigned
      );
      await stop.selectStopType(
        stopData.stopDetails.stopTypeDrop
      );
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
      await stop.createStop(); //click create button
      await action.verifySuccessMessage('Successfully created a stop');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Updating of Stop from past to current', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page); 
  
      //precondition
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberUnassigned
      );
      await stop.fillUpSourceReference(
        stopData.stopDetails.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopDetails.customerAuto
      ); //input customer details
      await stop.tickSelectDate(); //tick select date  
      let pastDate = await action.getPastDate(); //get past date
      await stop.selectDate(pastDate.toString()); //select date  
      await stop.createStop(); //click create button


      //Update Stop Details
      await stop.selectSourceReferenceView();
      await stop.editStopUnassigned(stopData.stopDetails.sourceRef);
      let currentDate = await action.getCurrentDate(); //get future date
      await stop.selectDate(currentDate.toString()); //select date
      await stop.updateStop(); //click update button    
      await action.verifySuccessMessage('Successfully updated a stop');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Updating of Stop from current to future', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page); 
  
      //precondition
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberAssigned
      );
      await stop.fillUpSourceReference(
        stopData.stopDetails.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopDetails.customerAuto
      ); //input customer details
      await stop.createStop(); //click create button

      //Update Stop Details
      await stop.selectSourceReferenceView();
      await stop.editStop(stopData.stopDetails.sourceRef);
      let futureDate = await action.getFutureDate(); //get future date
      await stop.selectDate(futureDate.toString()); //select date
      await stop.updateStop(); //click update button  
      await action.verifySuccessMessage('Successfully updated a stop');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Updating of Stop from future to current', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page); 
  
      //precondition
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberAssigned
      );
      await stop.fillUpSourceReference(
        stopData.stopDetails.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopDetails.customerAuto
      ); //input customer details
      let futureDate = await action.getFutureDate(); //get future date
      await stop.selectDate(futureDate.toString()); //select date  
      await stop.createStop(); //click create button


      //Update Stop Details
      await stop.selectSourceReferenceView();
      await stop.editStop(stopData.stopDetails.sourceRef);
      let currentDate = await action.getCurrentDate(); //get future date
      await stop.selectDate(currentDate.toString()); //select date
      await stop.updateStop(); //click update button    
      await action.verifySuccessMessage('Successfully updated a stop');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Updating customer contact details and destination', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page); 
  
      //precondition
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberAssigned
      );
      await stop.fillUpSourceReference(
        stopData.stopDetails.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopDetails.customerAuto
      ); //input customer details
      await stop.createStop(); //click create button

      //Update Stop Details
      await stop.selectSourceReferenceView();
      await stop.editStop(stopData.stopDetails.sourceRef);
      await stop.fillUpAutoCustomerDetails(
        stopData.stopDetails.newCustomerAuto
      ); //input customer details
      await stop.updateStop(); //click update button      
      await action.verifySuccessMessage('Successfully updated a stop');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Updating Load of a Stop', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page); 
  
      //precondition
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberAssigned
      );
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
      await stop.createStop(); //click create button

      //Update Stop Details
      await stop.selectSourceReferenceView();
      await stop.editStop(stopData.stopDetails.sourceRef);
      await stop.fillUpLoadDetails(
        stopData.stopDetails.newQuantity, 
        stopData.stopDetails.newVolume, 
        stopData.stopDetails.newVolume, 
        stopData.stopDetails.newLength, 
        stopData.stopDetails.newWidth, 
        stopData.stopDetails.newHeight
      ); // fill up load details
      await stop.updateStop(); //click update button        
      await action.verifySuccessMessage('Successfully updated a stop');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Updating Skills,Notes, Run, Custom fields of a Stop', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page); 
  
      //precondition
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberAssigned
      );
      await stop.fillUpSourceReference(
        stopData.stopDetails.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopDetails.customerAuto
      ); //input customer details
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
      await stop.createStop(); //click create button

      //Update Stop Details
      await stop.selectSourceReferenceView();
      await stop.editStop(stopData.stopDetails.sourceRef);
      await stop.selectSkill(
        stopData.stopDetails.newSkill
      );
      await stop.fillUpNotes(
        stopData.stopDetails.newNotes
      );
      await stop.fillUpCustomField(
        stopData.stopDetails.newCustomField
      );
      await stop.fillUpRun(
        stopData.stopDetails.newRun
      );
      await stop.updateStop(); //click update button        
      await action.verifySuccessMessage('Successfully updated a stop');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Updating the team member of a Stop - Assigned to Unassigned', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page); 

      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberAssigned
      ); //select a driver
      await stop.fillUpSourceReference(
        stopData.stopDetails.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopDetails.customerAuto
      ); //input customer details
      await stop.createStop(); //click create button

      //Update Stop Details
      await stop.selectSourceReferenceView();
      await stop.editStop(stopData.stopDetails.sourceRef);
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberUnassigned
      );
      await stop.updateStop(); //click update button        
      await action.verifySuccessMessage('Successfully updated a stop');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Updating the team member of a Stop - Assigned to Another driver', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page); 

      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberAssigned
      ); //select a driver
      await stop.fillUpSourceReference(
        stopData.stopDetails.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopDetails.customerAuto
      ); //input customer details
      await stop.createStop(); //click create button

      //Update Stop Details
      await stop.selectSourceReferenceView();
      await stop.editStop(stopData.stopDetails.sourceRef);
      await stop.selectTeamMember(
        stopData.stopDetails.newTeamMember
      );
      await stop.updateStop(); //click update button        
      await action.verifySuccessMessage('Successfully updated a stop');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Updating the Team Region of a Stop', async ({ page }) => {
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
      await stop.createStop(); //click create button

      //Update Stop Details
      await stop.selectSourceReferenceView();
      await stop.editStop(stopData.stopDetails.sourceRef);
      await stop.selectTeamRegion(
        stopData.stopDetails.newTeamRegion
      );
      await stop.updateStop(); //click update button        
      await action.verifySuccessMessage('Successfully updated a stop');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();    
    });

    test('Updating the appointment time of a Stop', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page); 

      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberAssigned
      ); //select a driver
      await stop.fillUpSourceReference(
        stopData.stopDetails.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopDetails.customerAuto
      ); //input customer details
      await stop.selectTime(
        stopData.stopDetails.appntTime
      ); //select a driver
      await stop.createStop(); //click create button

      //Update Stop Details
      await stop.selectSourceReferenceView();
      await stop.editStop(stopData.stopDetails.sourceRef);
      await stop.selectTime(
        stopData.stopDetails.newAppntTime
      ); //select a driver
      await stop.updateStop(); //click update button          
      await action.verifySuccessMessage('Successfully updated a stop');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Create Tracking Link for Future-Dated Unassigned Stop', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberUnassigned
      ); //select a driver
      await stop.fillUpSourceReference(
        stopData.stopDetails.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopDetails.customerAuto
      ); //input customer details
      await stop.tickSelectDate(); //tick select date  
      let futureDate = await action.getFutureDate(); //get future date
      await stop.selectDate(futureDate.toString()); //select date  
      await stop.createStop();

      // Selecting the future date
      await stop.selectSourceReferenceView();  // Switch to the source reference view
      const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
      await stop.selectStop(stopData.stopDetails.sourceRef); // Trigger the popup (new tab)
      const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

      // Verify that the new tab is the correct page
      console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
      await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab
      const newStop = await action.waitForNewTabAndCreatePage(page2, StopPage, 60000);
      await newStop.createTrackingLink();
      await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab

      //delete
      await action.switchBackTab(page);
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Create Tracking Link for Future-Dated Assigned Stop', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberAssigned
      ); //select a driver
      await stop.fillUpSourceReference(
        stopData.stopDetails.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopDetails.customerAuto
      ); //input customer details
      let futureDate = await action.getFutureDate(); //get future date
      await stop.selectDate(futureDate.toString()); //select date  
      await stop.createStop();

      // Selecting the future date
      await stop.selectSourceReferenceView();  // Switch to the source reference view
      const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
      await stop.selectStop(stopData.stopDetails.sourceRef); // Trigger the popup (new tab)
      const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

      // Verify that the new tab is the correct page
      console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
      await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab
      const newStop = await action.waitForNewTabAndCreatePage(page2, StopPage, 60000);
      await newStop.createTrackingLink();
      await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab      
      
      //delete
      await action.switchBackTab(page);
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Create Tracking Link for Current-Dated Unassigned Stop', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberUnassigned
      ); //select a driver
      await stop.fillUpSourceReference(
        stopData.stopDetails.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopDetails.customerAuto
      ); //input customer details
      await stop.tickSelectDate(); //tick select date  
      await stop.createStop();

      await stop.selectSourceReferenceView();  // Switch to the source reference view
      const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
      await stop.selectStop(stopData.stopDetails.sourceRef); // Trigger the popup (new tab)
      const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

      // Verify that the new tab is the correct page
      console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
      await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab
      const newStop = await action.waitForNewTabAndCreatePage(page2, StopPage, 60000);
      await newStop.createTrackingLink();
      await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab

      //delete
      await action.switchBackTab(page);
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Create Tracking Link for Current-Dated Assigned Stop', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberAssigned
      ); //select a driver
      await stop.fillUpSourceReference(
        stopData.stopDetails.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopDetails.customerAuto
      ); //input customer details
      await stop.createStop();

      await stop.selectSourceReferenceView();  // Switch to the source reference view
      const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
      await stop.selectStop(stopData.stopDetails.sourceRef); // Trigger the popup (new tab)
      const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

      // Verify that the new tab is the correct page
      console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
      await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab
      const newStop = await action.waitForNewTabAndCreatePage(page2, StopPage, 60000);
      await newStop.createTrackingLink();
      await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab
      
      //delete
      await action.switchBackTab(page);
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Create Tracking Link for Past-Dated Unassigned Stop', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page); 
  
      //precondition
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberUnassigned
      );
      await stop.fillUpSourceReference(
        stopData.stopDetails.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopDetails.customerAuto
      ); //input customer details
      await stop.tickSelectDate(); //tick select date  
      let pastDate = await action.getPastDate(); //get past date
      await stop.selectDate(pastDate.toString()); //select date  
      await stop.createStop(); //click create button


      await stop.selectSourceReferenceView();  // Switch to the source reference view
      const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
      await stop.selectStop(stopData.stopDetails.sourceRef); // Trigger the popup (new tab)
      const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

      // Verify that the new tab is the correct page
      console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
      await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab
      const newStop = await action.waitForNewTabAndCreatePage(page2, StopPage, 60000);
      await newStop.createTrackingLink();
      await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab
      
      //delete
      await action.switchBackTab(page);
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Create Tracking Link for Past-Dated Assigned Stop', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page); 
  
      //precondition
      await stop.openAddStop(); //Open stop form
      await stop.selectTeamMember(
        stopData.stopDetails.teamMemberAssigned
      );
      await stop.fillUpSourceReference(
        stopData.stopDetails.sourceRef
      ); // input source ref
      await stop.fillUpAutoCustomerDetails(
        stopData.stopDetails.customerAuto
      ); //input customer details
      let pastDate = await action.getPastDate(); //get past date
      await stop.selectDate(pastDate.toString()); //select date  
      await stop.createStop(); //click create button

      await stop.filterStatus("All");

      await stop.selectSourceReferenceView();  // Switch to the source reference view
      const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
      await stop.selectStop(stopData.stopDetails.sourceRef); // Trigger the popup (new tab)
      const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

      // Verify that the new tab is the correct page
      console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
      await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab
      const newStop = await action.waitForNewTabAndCreatePage(page2, StopPage, 60000);
      await newStop.createTrackingLink();
      await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab
      
      //delete
      await action.switchBackTab(page);
      await stop.selectAll();
      await stop.bulkDelete();
    });


    test('Export Stops', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);
      const filePath = data.downloadStopsPath;

      await stop.goToStopPage();
      await stop.creationOfStop(
        stopData.stopDetails.sourceRef
      );//1st stop creation
      await stop.creationOfStop(
        stopData.stopDetails.sourceRef
      );//2nd stop creation
      await action.reloadPage();//reload page

      await stop.exportStops(filePath); // Call the method
      
      // Verify the file exists after export
      await action.fileExists(filePath);
  
      // Clean up by deleting the file after verification
      await action.deleteFile(filePath);

      //delete
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Bulk deletion of Stops', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.goToStopPage();
      
      await stop.creationOfStop(
        stopData.stopDetails.sourceRef
      );//1st stop creation
      await stop.creationOfStop(
        stopData.stopDetails.sourceRef
      );//2nd stop creation

      await stop.selectAll();
      await stop.bulkDelete();
      await action.verifySuccessMessage('stops have been deleted!');

    });

    test('Single deletion of Stops', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.goToStopPage();
      await stop.creationOfStop(
        stopData.stopDetails.sourceRef
      );

      //Delete
      await stop.selectSourceReferenceView(); 
      await stop.deleteStop(
        stopData.stopDetails.sourceRef
      );
      await action.verifySuccessMessage('Stop was deleted!');

    });

    test('Bulk reassigning of Stops', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.goToStopPage();
      await stop.creationOfStop(
        stopData.stopDetails.sourceRef
      );
      await stop.creationOfStop(
        stopData.stopDetails.sourceRef
      );

      await stop.selectAll();
      await stop.bulkAssign();
      await action.verifySuccessMessage('have been assigned to');

      //delete
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Single reassigning of Stops', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.goToStopPage();
      await stop.creationOfStop(
        stopData.stopDetails.sourceRef
      );
      //ReAssigned
      await stop.selectSourceReferenceView(); 
      await stop.reassignedStop(
        stopData.stopDetails.sourceRef
      );
      await action.verifySuccessMessage('Stop was assigned to');

      //delete
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Bulk Changing of Stop statuses', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.goToStopPage();
      await stop.creationOfStopAssigned(
        stopData.stopDetails.sourceRef
      );
      await stop.creationOfStopAssigned(
        stopData.stopDetails.sourceRef
      );

      await stop.selectAll();
      await stop.bulkChangeStatus();
      await action.verifySuccessMessage('had their status changed to');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();
    });

    test('Single Changing of Stop statuses', async ({ page }) => {
      const stop = new StopPage(page);
      const action = new CommonAction(page);

      await stop.goToStopPage();
      await stop.creationOfStopAssigned(
        stopData.stopDetails.sourceRef
      );

      //change status
      await stop.selectSourceReferenceView(); 
      await stop.changeStatusStop(
        stopData.stopDetails.sourceRef
      );
      await action.verifySuccessMessage('Stop status was changed to');      
      
      //delete
      await stop.selectAll();
      await stop.bulkDelete();
    });

});