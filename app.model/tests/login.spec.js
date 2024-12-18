const { test, expect } = require('@playwright/test');
const CommonAction = require('../pages/common.action.js'); 
const LoginPage = require('../pages/login.page.js'); // Use `require` for CommonJS

const data  = require('../data/test-data.json');

test('Manual login for Team Owner', async ({ page }) => {
  const loginPage = new LoginPage(page); 
  const action = new CommonAction(page);  // Create an instance of LoginPage

  await action.navigateToApp();
  await loginPage.login(data.teamOwner.email, data.teamOwner.password);
  await action.checkPageExistence("Locate2u - Getting Started");
});
