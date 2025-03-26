const { test, expect } = require('@playwright/test');
const CommonAction = require('../pages/common.action.js'); 
const LoginPage = require('../pages/login.page.js'); 
const StopPage = require('../pages/stops.page.js');
const RunSchedulePage = require('../pages/runSchedule.page.js');

const data  = require('../data/test-data.json');
const runScheduleData = require('../data/runSchedule-data.json');

test.describe("Run Schedule Tests", () => {
  test.beforeEach(async ({ page }) => {
      const loginPage = new LoginPage(page);
      const action = new CommonAction(page);

      await action.navigateToApp(); //Open App Portal
      await loginPage.login(data.teamOwner.email, data.teamOwner.password); //Login to App portal
      await action.fixedMenuBar();
  });
        test('Create run schedule', async ({ page }) => {
            const action = new CommonAction(page);
            const runSchedule = new RunSchedulePage(page);
        
            await runSchedule.goToSettingsPage();
            await runSchedule.goToRunSchedule();
            await runSchedule.createRunSched();
            await runSchedule.inputRunSchedDetails(
                runScheduleData.runScheduleDetails.rsName,
                runScheduleData.runScheduleDetails.rsNumber,
                runScheduleData.runScheduleDetails.rsTeamMember,
                runScheduleData.runScheduleDetails.rsCustomer
            );

            await runSchedule.createRunSchedule();
            await action.verifySuccessMessage('Successfully created a run schedule.');

            //delete
            await runSchedule.goToRunSchedule();
            await runSchedule.deleteRunSchedule(runScheduleData.runScheduleDetails.rsName);
        });

        test('Import run schedule', async ({ page }) => {
            const runSchedule = new RunSchedulePage(page);
            const action = new CommonAction(page);
            const filePath = data.uploadRunSchedulePath;
      
            await runSchedule.goToSettingsPage();
            await runSchedule.goToRunSchedule();
      
            await runSchedule.importRunSchedule(filePath); // Call the method
            await action.verifySuccessMessage('The runSchedules have been successfully uploaded');    
            await action.checkTextVisible(runScheduleData.runScheduleDetails.rsName);
      
            //delete
            await runSchedule.deleteRunSchedule(runScheduleData.runScheduleDetails.rsName);
          });
      
});