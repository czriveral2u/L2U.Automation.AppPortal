const { test, expect } = require('@playwright/test');
const CommonAction = require('../pages/common.action.js'); 
const LoginPage = require('../pages/login.page.js');
const StopPage = require('../pages/stops.page.js');
const TripPage = require('../pages/trips.page.js');

const data  = require('../data/test-data.json');

test('Create Assigned Current dated Stop', async ({ page }) => {
  const loginPage = new LoginPage(page); 
  const action = new CommonAction(page); 
  const stop = new StopPage(page);
  const trip = new TripPage(page);  // Create an instance of LoginPage

  await action.navigateToApp(); //Open App Portal
  await loginPage.login(data.teamOwner.email, data.teamOwner.password); //Login to App portal
  await action.fixedMenuBar();
  await stop.openAddStop(); //Open stop form
  //await stop.selectServicePackage(data.servicePackage.servicePackage1) // select Service Package
  await stop.selectTeamMember(data.drivers.teamMember1); //select a driver
  await stop.fillUpSourceReference(data.stopDetails.sourceRef); // input source ref
  await stop.fillUpCustomerDetails(data.stopDetails.customerManual, data.stopDetails.destination, data.stopDetails.phone, data.stopDetails.email); //input customer details
  await stop.fillUpLoadDetails(data.stopDetails.quantity, data.stopDetails.volume, data.stopDetails.weight, data.stopDetails.length, data.stopDetails.width, data.stopDetails.height); // fill up load details
  await stop.createStop(); //click create button

  //Verify in Trip Page
  await trip.checkStopsInTrip(data.drivers.teamMember1);
  await trip.selectSourceReferenceView();
  //await trip.openStopDetails(data.stopDetails.sourceRef);
});