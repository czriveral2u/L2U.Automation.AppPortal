const { test, expect } = require('@playwright/test');
const CommonAction = require('../pages/common.action.js');
const LoginPage = require('../pages/login.page.js');
const StopPage = require('../pages/stops.page.js');

const data = require('../data/test-data.json');
const stopData = require('../data/stops-data.json');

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
      stopData.stopsSourceReference.sourceRef1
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
    await stop.selectSourceReferenceView();
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef1
    );
  });

  test('Create Unassigned Current dated Stops', async ({ page }) => {
    const stop = new StopPage(page);
    const action = new CommonAction(page);

    await stop.openAddStop(); //Open stop form
    await stop.selectTeamMember(
      stopData.stopDetails.teamMemberUnassigned
    ); //select a driver
    await stop.fillUpSourceReference(
      stopData.stopsSourceReference.sourceRef2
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
    await stop.selectSourceReferenceView();
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef2
    );
  });

  test('Creation of Stop with no trip date', async ({ page }) => {
    const stop = new StopPage(page);
    const action = new CommonAction(page);

    await stop.openAddStop(); //Open stop form
    await stop.selectTeamMember(
      stopData.stopDetails.teamMemberUnassigned
    );
    await stop.fillUpSourceReference(
      stopData.stopsSourceReference.sourceRef3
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
    await stop.selectSourceReferenceView();
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef3
    );
  });

  test('Create Assigned Future dated Stops', async ({ page }) => {
    const stop = new StopPage(page);
    const action = new CommonAction(page);

    await stop.openAddStop(); //Open stop form
    await stop.selectTeamMember(
      stopData.stopDetails.teamMemberAssigned
    );
    await stop.fillUpSourceReference(
      stopData.stopsSourceReference.sourceRef4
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
    await stop.selectSourceReferenceView();
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef4
    );
  });

  test('Create Unassigned Future Dated Stops', async ({ page }) => {
    const stop = new StopPage(page);
    const action = new CommonAction(page);

    await stop.openAddStop(); //Open stop form
    await stop.selectTeamMember(
      stopData.stopDetails.teamMemberUnassigned
    );
    await stop.fillUpSourceReference(
      stopData.stopsSourceReference.sourceRef5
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
    await stop.selectSourceReferenceView();
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef5
    );
  });

  test('Create Stops with autofill customer contact', async ({ page }) => {
    const stop = new StopPage(page);
    const action = new CommonAction(page);

    await stop.openAddStop(); //Open stop form
    await stop.selectTeamMember(
      stopData.stopDetails.teamMemberAssigned
    );
    await stop.fillUpSourceReference(
      stopData.stopsSourceReference.sourceRef6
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
    await stop.selectSourceReferenceView();
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef6
    );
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
      stopData.stopsSourceReference.sourceRef7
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
    await stop.selectSourceReferenceView();
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef7
    );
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
      stopData.stopsSourceReference.sourceRef8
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
    await stop.selectSourceReferenceView();
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef8
    );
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
      stopData.stopsSourceReference.sourceRef9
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
    await stop.editStopUnassigned(stopData.stopsSourceReference.sourceRef9);
    let currentDate = await action.getCurrentDate(); //get future date
    await stop.selectDate(currentDate.toString()); //select date
    await stop.updateStop(); //click update button    
    await action.verifySuccessMessage('Successfully updated a stop');

    //delete
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef9
    );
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
      stopData.stopsSourceReference.sourceRef10
    ); // input source ref
    await stop.fillUpAutoCustomerDetails(
      stopData.stopDetails.customerAuto
    ); //input customer details
    await stop.createStop(); //click create button

    //Update Stop Details
    await stop.selectSourceReferenceView();
    await stop.editStop(stopData.stopsSourceReference.sourceRef10);
    let futureDate = await action.getFutureDate(); //get future date
    await stop.selectDate(futureDate.toString()); //select date
    await stop.updateStop(); //click update button  
    await action.verifySuccessMessage('Successfully updated a stop');

    //delete
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef10
    );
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
      stopData.stopsSourceReference.sourceRef11
    ); // input source ref
    await stop.fillUpAutoCustomerDetails(
      stopData.stopDetails.customerAuto
    ); //input customer details
    let futureDate = await action.getFutureDate(); //get future date
    await stop.selectDate(futureDate.toString()); //select date  
    await stop.createStop(); //click create button


    //Update Stop Details
    await stop.selectSourceReferenceView();
    await stop.editStop(stopData.stopsSourceReference.sourceRef11);
    let currentDate = await action.getCurrentDate(); //get future date
    await stop.selectDate(currentDate.toString()); //select date
    await stop.updateStop(); //click update button    
    await action.verifySuccessMessage('Successfully updated a stop');

    //delete
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef11
    );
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
      stopData.stopsSourceReference.sourceRef12
    ); // input source ref
    await stop.fillUpAutoCustomerDetails(
      stopData.stopDetails.customerAuto
    ); //input customer details
    await stop.createStop(); //click create button

    //Update Stop Details
    await stop.selectSourceReferenceView();
    await stop.editStop(stopData.stopsSourceReference.sourceRef12);
    await stop.fillUpAutoCustomerDetails(
      stopData.stopDetails.newCustomerAuto
    ); //input customer details
    await stop.updateStop(); //click update button      
    await action.verifySuccessMessage('Successfully updated a stop');

    //delete
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef12
    );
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
      stopData.stopsSourceReference.sourceRef13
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
    await stop.editStop(stopData.stopsSourceReference.sourceRef13);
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
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef13
    );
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
      stopData.stopsSourceReference.sourceRef14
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
    await stop.editStop(stopData.stopsSourceReference.sourceRef14);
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
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef14
    );
  });

  test('Updating the team member of a Stop - Assigned to Unassigned', async ({ page }) => {
    const stop = new StopPage(page);
    const action = new CommonAction(page);

    await stop.openAddStop(); //Open stop form
    await stop.selectTeamMember(
      stopData.stopDetails.teamMemberAssigned
    ); //select a driver
    await stop.fillUpSourceReference(
    stopData.stopsSourceReference.sourceRef15
    ); // input source ref
    await stop.fillUpAutoCustomerDetails(
      stopData.stopDetails.customerAuto
    ); //input customer details
    await stop.createStop(); //click create button

    //Update Stop Details
    await stop.selectSourceReferenceView();
    await stop.editStop(stopData.stopsSourceReference.sourceRef15);
    await stop.selectTeamMember(
      stopData.stopDetails.teamMemberUnassigned
    );
    await stop.updateStop(); //click update button        
    await action.verifySuccessMessage('Successfully updated a stop');

    //delete
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef15
    );
  });

  test('Updating the team member of a Stop - Assigned to Another driver', async ({ page }) => {
    const stop = new StopPage(page);
    const action = new CommonAction(page);

    await stop.openAddStop(); //Open stop form
    await stop.selectTeamMember(
      stopData.stopDetails.teamMemberAssigned
    ); //select a driver
    await stop.fillUpSourceReference(
      stopData.stopsSourceReference.sourceRef16
    ); // input source ref
    await stop.fillUpAutoCustomerDetails(
      stopData.stopDetails.customerAuto
    ); //input customer details
    await stop.createStop(); //click create button

    //Update Stop Details
    await stop.selectSourceReferenceView();
    await stop.editStop(stopData.stopsSourceReference.sourceRef16);
    await stop.selectTeamMember(
      stopData.stopDetails.newTeamMember
    );
    await stop.updateStop(); //click update button        
    await action.verifySuccessMessage('Successfully updated a stop');

    //delete
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef16
    );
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
      stopData.stopsSourceReference.sourceRef17
    ); // input source ref
    await stop.fillUpAutoCustomerDetails(
      stopData.stopDetails.customerAuto
    ); //input customer details
    await stop.createStop(); //click create button

    //Update Stop Details
    await stop.selectSourceReferenceView();
    await stop.editStop(stopData.stopsSourceReference.sourceRef17);
    await stop.selectTeamRegion(
      stopData.stopDetails.newTeamRegion
    );
    await stop.updateStop(); //click update button        
    await action.verifySuccessMessage('Successfully updated a stop');

    //delete
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef17
    );
  });

  test('Updating the appointment time of a Stop', async ({ page }) => {
    const stop = new StopPage(page);
    const action = new CommonAction(page);

    await stop.openAddStop(); //Open stop form
    await stop.selectTeamMember(
      stopData.stopDetails.teamMemberAssigned
    ); //select a driver
    await stop.fillUpSourceReference(
      stopData.stopsSourceReference.sourceRef18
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
    await stop.editStop(stopData.stopsSourceReference.sourceRef18);
    await stop.selectTime(
      stopData.stopDetails.newAppntTime
    ); //select a driver
    await stop.updateStop(); //click update button          
    await action.verifySuccessMessage('Successfully updated a stop');

    //delete
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef18
    );
  });

  test('Create Tracking Link for Future-Dated Unassigned Stop', async ({ page }) => {
    const stop = new StopPage(page);
    const action = new CommonAction(page);

    await stop.openAddStop(); //Open stop form
    await stop.selectTeamMember(
      stopData.stopDetails.teamMemberUnassigned
    ); //select a driver
    await stop.fillUpSourceReference(
      stopData.stopsSourceReference.sourceRef19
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
    await stop.selectStop(stopData.stopsSourceReference.sourceRef19); // Trigger the popup (new tab)
    const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

    // Verify that the new tab is the correct page
    console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
    await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab
    const newStop = await action.waitForNewTabAndCreatePage(page2, StopPage, 60000);
    await newStop.createTrackingLink();
    await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab

    //delete
    await action.switchBackTab(page);
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef19
    );
  });

  test('Create Tracking Link for Future-Dated Assigned Stop', async ({ page }) => {
    const stop = new StopPage(page);
    const action = new CommonAction(page);

    await stop.openAddStop(); //Open stop form
    await stop.selectTeamMember(
      stopData.stopDetails.teamMemberAssigned
    ); //select a driver
    await stop.fillUpSourceReference(
      stopData.stopsSourceReference.sourceRef20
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
    await stop.selectStop(stopData.stopsSourceReference.sourceRef20); // Trigger the popup (new tab)
    const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

    // Verify that the new tab is the correct page
    console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
    await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab
    const newStop = await action.waitForNewTabAndCreatePage(page2, StopPage, 60000);
    await newStop.createTrackingLink();
    await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab      

    //delete
    await action.switchBackTab(page);
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef20
    );
  });

  test('Create Tracking Link for Current-Dated Unassigned Stop', async ({ page }) => {
    const stop = new StopPage(page);
    const action = new CommonAction(page);

    await stop.openAddStop(); //Open stop form
    await stop.selectTeamMember(
      stopData.stopDetails.teamMemberUnassigned
    ); //select a driver
    await stop.fillUpSourceReference(
      stopData.stopsSourceReference.sourceRef21
    ); // input source ref
    await stop.fillUpAutoCustomerDetails(
      stopData.stopDetails.customerAuto
    ); //input customer details
    await stop.tickSelectDate(); //tick select date  
    await stop.createStop();

    await stop.selectSourceReferenceView();  // Switch to the source reference view
    const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
    await stop.selectStop(stopData.stopsSourceReference.sourceRef21); // Trigger the popup (new tab)
    const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

    // Verify that the new tab is the correct page
    console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
    await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab
    const newStop = await action.waitForNewTabAndCreatePage(page2, StopPage, 60000);
    await newStop.createTrackingLink();
    await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab

    //delete
    await action.switchBackTab(page);
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef21
    );
  });

  test('Create Tracking Link for Current-Dated Assigned Stop', async ({ page }) => {
    const stop = new StopPage(page);
    const action = new CommonAction(page);

    await stop.openAddStop(); //Open stop form
    await stop.selectTeamMember(
      stopData.stopDetails.teamMemberAssigned
    ); //select a driver
    await stop.fillUpSourceReference(
      stopData.stopsSourceReference.sourceRef22
    ); // input source ref
    await stop.fillUpAutoCustomerDetails(
      stopData.stopDetails.customerAuto
    ); //input customer details
    await stop.createStop();

    await stop.selectSourceReferenceView();  // Switch to the source reference view
    const page2Promise = action.waitForPopup(); // Set up the listener for the popup event
    await stop.selectStop(stopData.stopsSourceReference.sourceRef22); // Trigger the popup (new tab)
    const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

    // Verify that the new tab is the correct page
    console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
    await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab
    const newStop = await action.waitForNewTabAndCreatePage(page2, StopPage, 60000);
    await newStop.createTrackingLink();
    await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab

    //delete
    await action.switchBackTab(page);
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef22
    );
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
      stopData.stopsSourceReference.sourceRef23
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
    await stop.selectStop(stopData.stopsSourceReference.sourceRef23); // Trigger the popup (new tab)
    const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

    // Verify that the new tab is the correct page
    console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
    await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab
    const newStop = await action.waitForNewTabAndCreatePage(page2, StopPage, 60000);
    await newStop.createTrackingLink();
    await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab

    //delete
    await action.switchBackTab(page);
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef23
    );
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
      stopData.stopsSourceReference.sourceRef24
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
    await stop.selectStop(stopData.stopsSourceReference.sourceRef24); // Trigger the popup (new tab)
    const page2 = await action.getNewTabReference(page2Promise); // Wait for the popup to open and get the reference to the new tab

    // Verify that the new tab is the correct page
    console.log("Popup opened:", page2.url()); // Optional log for the new tab URL
    await action.verifyNewTabURL(page2, '/stops/details/');  // Verify correct URL in the new tab
    const newStop = await action.waitForNewTabAndCreatePage(page2, StopPage, 60000);
    await newStop.createTrackingLink();
    await action.verifySuccessMessageTrackingLink(page2);// Verify success message on the new tab

    //delete
    await action.switchBackTab(page);
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef24
    );
  });


  test('Export Stops', async ({ page }) => {
    const stop = new StopPage(page);
    const action = new CommonAction(page);
    const filePath = data.downloadStopsPath;

    await stop.goToStopPage();
    await stop.creationOfStop(
      stopData.stopsSourceReference.sourceRef25
    );//1st stop creation
    await stop.creationOfStop(
      stopData.stopsSourceReference.sourceRef26
    );//2nd stop creation
    await action.reloadPage();//reload page

    await stop.exportStops(filePath); // Call the method

    // Verify the file exists after export
    await action.fileExists(filePath);

    // Clean up by deleting the file after verification
    await action.deleteFile(filePath);

    //delete
    await stop.selectSourceReferenceView();
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef25
    );
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef26
    );
  });

  // test('Bulk deletion of Stops', async ({ page }) => {
  //   const stop = new StopPage(page);
  //   const action = new CommonAction(page);

  //   await stop.goToStopPage();

  //   await stop.creationOfStop(
  //     stopData.stopDetails.sourceRef
  //   );//1st stop creation
  //   await stop.creationOfStop(
  //     stopData.stopDetails.sourceRef
  //   );//2nd stop creation

  //   await stop.selectAll();
  //   await stop.bulkDelete();
  //   await action.verifySuccessMessage('stops have been deleted!');

  // });

  test('Single deletion of Stops', async ({ page }) => {
    const stop = new StopPage(page);
    const action = new CommonAction(page);

    await stop.goToStopPage();
    await stop.creationOfStop(
      stopData.stopsSourceReference.sourceRef27
    );

    //Delete
    await stop.selectSourceReferenceView();
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef27
    );
    await action.verifySuccessMessage('Stop was deleted!');

  });

  // test('Bulk reassigning of Stops', async ({ page }) => {
  //   const stop = new StopPage(page);
  //   const action = new CommonAction(page);

  //   await stop.goToStopPage();
  //   await stop.creationOfStop(
  //     stopData.stopsSourceReference.sourceRef28
  //   );
  //   await stop.creationOfStop(
  //     stopData.stopsSourceReference.sourceRef29
  //   );

  //   await stop.selectAll();
  //   await stop.bulkAssign();
  //   await action.verifySuccessMessage('have been assigned to');

  //   //delete
  //   await stop.selectSourceReferenceView();
  //   await stop.deleteStop(
  //     stopData.stopsSourceReference.sourceRef28
  //   );
  //   await stop.deleteStop(
  //     stopData.stopsSourceReference.sourceRef29
  //   );
  // });

  test('Single reassigning of Stops', async ({ page }) => {
    const stop = new StopPage(page);
    const action = new CommonAction(page);

    await stop.goToStopPage();
    await stop.creationOfStop(
      stopData.stopsSourceReference.sourceRef28
    );
    //ReAssigned
    await stop.selectSourceReferenceView();
    await stop.reassignedStop(
      stopData.stopsSourceReference.sourceRef28
    );
    await action.verifySuccessMessage('Stop was assigned to');

    //delete
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef28
    );
  });

  // test('Bulk Changing of Stop statuses', async ({ page }) => {
  //   const stop = new StopPage(page);
  //   const action = new CommonAction(page);

  //   await stop.goToStopPage();
  //   await stop.creationOfStopAssigned(
  //     stopData.stopsSourceReference.sourceRef31,
  //     stopData.stopDetails.teamMemberAssigned
  //   );
  //   await stop.creationOfStopAssigned(
  //     stopData.stopsSourceReference.sourceRef32,
  //     stopData.stopDetails.teamMemberAssigned
  //   );

  //   await stop.selectAll();
  //   await stop.bulkChangeStatus();
  //   await action.verifySuccessMessage('had their status changed to');

  //   //delete
  //   await stop.selectSourceReferenceView();
  //   await stop.deleteStop(
  //     stopData.stopsSourceReference.sourceRef31
  //   );
  //   await stop.deleteStop(
  //     stopData.stopsSourceReference.sourceRef32
  //   );
  // });

  test('Single Changing of Stop statuses', async ({ page }) => {
    const stop = new StopPage(page);
    const action = new CommonAction(page);

    await stop.goToStopPage();
    await stop.creationOfStopAssigned(
      stopData.stopsSourceReference.sourceRef29,
      stopData.stopDetails.teamMemberAssigned
    );

    //change status
    await stop.selectSourceReferenceView();
    await stop.changeStatusStop(
      stopData.stopsSourceReference.sourceRef29
    );
    await action.verifySuccessMessage('Stop status was changed to');
    await stop.filterStatus("All");
    //delete
    await stop.deleteStop(
      stopData.stopsSourceReference.sourceRef29
    );
  });

});