const { test, expect } = require('@playwright/test');
const CommonAction = require('../pages/common.action.js');
const LoginPage = require('../pages/login.page.js');
const ProfilePage = require('../pages/profile.page.js'); // Use `require` for CommonJS

const data = require('../data/test-data.json');

test.describe("Login Tests", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const action = new CommonAction(page);

    await action.navigateToApp();
  });
  test('Manual login for Team Owner', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const profile = new ProfilePage(page);
    const action = new CommonAction(page);  // Create an instance of LoginPage

    await loginPage.login(
      data.teamOwner.email,
      data.teamOwner.password
    );
    await action.checkPageExistence("Locate2u - Getting Started");
    await action.fixedMenuBar();
    await profile.navigateToMyProfile(
      data.teamOwner.name
    );
    await action.checkHeadingExistence("Team Owner");
  });

  test('Manual login for Team Manager', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const profile = new ProfilePage(page);
    const action = new CommonAction(page);  // Create an instance of LoginPage

    await loginPage.login(
      data.teamManager.email,
      data.teamManager.password
    );
    await action.checkPageExistence("Locate2u - Dashboard");
    await action.fixedMenuBar();
    await profile.navigateToMyProfile(
      data.teamManager.name
    );
    await action.checkHeadingExistence("Team Manager");
  });

  test('Manual login for Team Member', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const profile = new ProfilePage(page);
    const action = new CommonAction(page);  // Create an instance of LoginPage

    await loginPage.login(
      data.teamMember.email,
      data.teamMember.password
    );
    await action.checkPageExistence("Locate2u - Stops");
    await action.fixedMenuBar();
    await profile.navigateToMyProfile(
      data.teamMember.name
    );
    await action.checkHeadingExistence("Team Member");
  });

  test('Manual login for Office Staff', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const profile = new ProfilePage(page);
    const action = new CommonAction(page);  // Create an instance of LoginPage

    await loginPage.login(
      data.officeStaff.email,
      data.officeStaff.password
    );
    await action.checkPageExistence("Locate2u - Dashboard");
    await action.fixedMenuBar();
    await profile.navigateToMyProfile(
      data.officeStaff.name
    );
    await action.checkHeadingExistence("Office Staff");
  });

  test('Manual login for Warehouse Manager', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const profile = new ProfilePage(page);
    const action = new CommonAction(page);  // Create an instance of LoginPage

    await loginPage.login(
      data.warehouseManager.email,
      data.warehouseManager.password
    );
    await action.checkPageExistence("Locate2u - Dashboard");
    await action.fixedMenuBar();
    await profile.navigateToMyProfile(
      data.warehouseManager.name
    );
    await action.checkHeadingExistence("Warehouse Manager");
  });

  test('Manual login for Support Staff', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const action = new CommonAction(page);  // Create an instance of LoginPage

    await loginPage.login(
      data.supportStaff.email,
      data.supportStaff.password
    );
    await action.checkPageExistence("Locate2u - Stops");
  });

  test('Manual login for Standalone', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const action = new CommonAction(page);  // Create an instance of LoginPage

    await loginPage.login(
      data.standalone.email,
      data.standalone.password
    );
    await action.checkPageExistence("Locate2u - Billing Profile");
  });

  test('Manual login for Customer', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const action = new CommonAction(page);  // Create an instance of LoginPage

    await loginPage.login(
      data.customer.email,
      data.customer.password
    );
    await action.checkPageExistence("Locate2u - Stops");
  });

  test('Manual login for Customer Admin', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const action = new CommonAction(page);  // Create an instance of LoginPage

    await loginPage.login(
      data.customerAdmin.email,
      data.customerAdmin.password
    );
    await action.checkPageExistence("Locate2u - Stops");
  });
});