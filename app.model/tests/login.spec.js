const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/login.page.js');  // Use `require` for CommonJS

test('test', async ({ page }) => {
  const loginPage = new LoginPage(page);  // Create an instance of LoginPage

  await page.goto('https://id-test.locate2u.com/');
  await loginPage.login('czarina.rivera@locate2u.com', 'P@ssw0rd24!');
  await page.goto('https://app-test.locate2u.com/support/onboarding');
});
