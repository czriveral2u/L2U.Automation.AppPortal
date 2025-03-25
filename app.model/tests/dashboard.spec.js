const { test, expect } = require('@playwright/test');
const CommonAction = require('../pages/common.action.js'); 
const LoginPage = require('../pages/login.page.js'); 
const StopPage = require('../pages/stops.page.js');
const DashboardPage = require('../pages/dashboard.page.js');

const data  = require('../data/test-data.json');
const stopData = require('../data/stops-data.json');
const dashboardData = require('../data/dashboard-data.json');

test.describe("Dashboard Tests", () => {
  test.beforeEach(async ({ page }) => {
      const loginPage = new LoginPage(page);
      const action = new CommonAction(page);

      await action.navigateToApp(); //Open App Portal
      await loginPage.login(data.teamOwner.email, data.teamOwner.password); //Login to App portal
      await action.fixedMenuBar();
  });
        test('Select Current Date', async ({ page }) => {
            const stop = new StopPage(page);
            const action = new CommonAction(page);
            const dashboard = new DashboardPage(page);
        
            await stop.goToStopPage();
            await stop.creationOfStopAssigned(
                dashboardData.dashboardSourceReference.sourceRef1,
                stopData.stopDetails.teamMemberAssigned
            );
            await dashboard.goToDashboard();

            //delete
            await stop.goToStopPage();
            await stop.selectSourceReferenceView();
            await stop.deleteStop(
                dashboardData.dashboardSourceReference.sourceRef1,
            );
        });

        test('Select Future Date', async ({ page }) => {
            const stop = new StopPage(page);
            const action = new CommonAction(page);
            const dashboard = new DashboardPage(page);
        
            await stop.openAddStop(); //Open stop form
            await stop.selectTeamMember(
                stopData.stopDetails.teamMemberAssigned
            );
            await stop.fillUpSourceReference(
                dashboardData.dashboardSourceReference.sourceRef2
            ); // input source ref
            await stop.fillUpAutoCustomerDetails(
                stopData.stopDetails.customerAuto
            ); //input customer details
            let futureDate = await action.getFutureDate(); //get future date
            await stop.selectDate(futureDate.toString()); //select date  
            await stop.createStop(); //click create button

            await dashboard.goToDashboard();
            //await dashboard.selectDate(futureDate.toString()); //select date  

            //delete
            await stop.goToStopPage();
            await stop.selectSourceReferenceView();
            await stop.deleteStop(
                dashboardData.dashboardSourceReference.sourceRef2,
            );
        });

        test('Select Past Date', async ({ page }) => {
            const stop = new StopPage(page);
            const action = new CommonAction(page);
            const dashboard = new DashboardPage(page);
        
            await stop.openAddStop(); //Open stop form
            await stop.selectTeamMember(
                stopData.stopDetails.teamMemberAssigned
            );
            await stop.fillUpSourceReference(
                dashboardData.dashboardSourceReference.sourceRef3
            ); // input source ref
            await stop.fillUpAutoCustomerDetails(
                stopData.stopDetails.customerAuto
            ); //input customer details
            let pastDate = await action.getPastDate(); //get past date
            await stop.selectDate(pastDate.toString()); //select date  
            await stop.createStop(); //click create button

            await dashboard.goToDashboard();
            //await dashboard.selectDate(futureDate.toString()); //select date  

            //delete
            await stop.goToStopPage();
            await stop.filterStatus("All");
            await stop.selectSourceReferenceView();
            await stop.deleteStop(
                dashboardData.dashboardSourceReference.sourceRef3,
            );
     });

});