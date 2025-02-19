const { test, expect } = require('@playwright/test');
const CommonAction = require('../pages/common.action.js'); 
const LoginPage = require('../pages/login.page.js');
const CustomerPage = require('../pages/customer.page.js'); 

const data  = require('../data/test-data.json');
const customerData  = require('../data/customer-data.json');

test.describe("Customer Tests", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page); 
    const action = new CommonAction(page); 

    await action.navigateToApp(); //Open App Portal
    await loginPage.login(data.teamOwner.email, data.teamOwner.password); //Login to App portal
    await action.fixedMenuBar();
  });
      test('Creation of Customer profile', async ({ page }) => {
        const customer = new CustomerPage(page);
        const action = new CommonAction(page);
  
        await customer.openAddCustomer();
        await customer.inputCustomerDetails(
            customerData.customer.firstname,
            customerData.customer.lastname,
            customerData.customer.company,
            customerData.customer.abn,
            customerData.customer.address,
            customerData.customer.email,
            customerData.customer.phone,
        );
        await customer.clickCreateCustomer(); //click create button
        await action.verifySuccessMessage('Successfully created customer.');    

        //cleanUp
        await customer.deleteCustomer(
          customerData.customer.firstname
        );
      });

      test('Creation of Customer profile with login account', async ({ page }) => {
        const customer = new CustomerPage(page);
        const action = new CommonAction(page);
  
        let randomEmail = await action.getRandomEmail();
        
        await customer.openAddCustomer();
        await customer.inputCustomerDetails(
            customerData.customer.firstname,
            customerData.customer.lastname,
            customerData.customer.company,
            customerData.customer.abn,
            customerData.customer.address,
            randomEmail.toString(),
            customerData.customer.phone,
        );
        await customer.selectCreateWithAccount();
        await customer.inputPassword(
          customerData.customer.password,
        );
        await customer.clickCreateCustomer(); //click create button
        await customer.clickConfirmButton(); //click create button
        await action.verifySuccessMessage('Successfully created customer.');    

        //cleanUp
        await customer.deleteCustomer(
          customerData.customer.firstname
        );
    });

    test('Updating of Customer profile details', async ({ page }) => {
      const customer = new CustomerPage(page);
      const action = new CommonAction(page);

      await customer.openAddCustomer();
      await customer.inputCustomerDetails(
          customerData.customer.firstname,
          customerData.customer.lastname,
          customerData.customer.company,
          customerData.customer.abn,
          customerData.customer.address,
          customerData.customer.email,
          customerData.customer.phone,
      );
      await customer.clickCreateCustomer(); //click create button

      //EDIT
      await customer.editCustomer(
        customerData.customer.firstname
      );
      await customer.inputCustomerDetails(
        customerData.customer.newFirstname,
        customerData.customer.newLastname,
        customerData.customer.newCompany,
        customerData.customer.newAbn,
        customerData.customer.newAddress,
        customerData.customer.newEmail,
        customerData.customer.newPhone,
      );
      await customer.clickUpdateCustomer();
      await action.verifySuccessMessage('Successfully updated customer.');    

      //cleanUp
      await customer.deleteCustomer(
        customerData.customer.firstname
      );
    });

    test('Importing of Customer', async ({ page }) => {
      const customer = new CustomerPage(page);
      const action = new CommonAction(page);
      const filePath = data.uploadCustomerPath;

      await customer.goToCustomerPage();

      await customer.importCustomer(filePath); // Call the method
      await action.verifySuccessMessage('The customers have been successfully uploaded');    
      await action.checkTextVisible(customerData.customer.company);

      //cleanUp
      await customer.deleteCustomer(
        customerData.customer.firstname
      );
    });

    test('Exporting of Customer', async ({ page }) => {
      const customer = new CustomerPage(page);
      const action = new CommonAction(page);
      const filePath = data.downloadCustomerPath;

      await customer.goToCustomerPage();

      await customer.exportCustomer(filePath); // Call the method
      
      // Verify the file exists after export
      await action.fileExists(filePath);
  
      // Clean up by deleting the file after verification
      await action.deleteFile(filePath);
    });

    test('Downloading of Customer Template', async ({ page }) => {
      const customer = new CustomerPage(page);
      const action = new CommonAction(page);
      const filePath = data.downloadCustomerTemplatePath;

      await customer.goToCustomerPage();

      await customer.downloadCustomerTemplate(filePath); // Call the method
      
      // Verify the file exists after export
      await action.fileExists(filePath);
  
      // Clean up by deleting the file after verification
      await action.deleteFile(filePath);
    });

    test('Select a Team Region', async ({ page }) => {
      const customer = new CustomerPage(page);
      const action = new CommonAction(page);

      await customer.openAddCustomer();
      await customer.selectTeamRegion(
        customerData.customer.teamRegion
      );
      await customer.inputCustomerDetails(
          customerData.customer.firstname,
          customerData.customer.lastname,
          customerData.customer.company,
          customerData.customer.abn,
          customerData.customer.address,
          customerData.customer.email,
          customerData.customer.phone,
      );
      await customer.clickCreateCustomer();
      
      await customer.searchTeamRegion(
        customerData.customer.teamRegion
      );

      await action.checkTextVisible(customerData.customer.company);
      await action.checkTextNotVisible(customerData.customerList.customer1);
      await action.checkTextNotVisible(customerData.customerList.customer2);

      //cleanUp
      await customer.deleteCustomer(
        customerData.customer.firstname
      );
    });

    test('Search for a Customer', async ({ page }) => {
      const customer = new CustomerPage(page);
      const action = new CommonAction(page);

      await customer.openAddCustomer();
      await customer.selectTeamRegion(
        customerData.customer.teamRegion
      );
      await customer.inputCustomerDetails(
          customerData.customer.firstname,
          customerData.customer.lastname,
          customerData.customer.company,
          customerData.customer.abn,
          customerData.customer.address,
          customerData.customer.email,
          customerData.customer.phone,
      );
      await customer.clickCreateCustomer();
      
      await customer.searchCustomer(
        customerData.customer.company
      );

      await action.checkTextVisible(customerData.customer.company);
      await action.checkTextNotVisible(customerData.customerList.customer1);
      await action.checkTextNotVisible(customerData.customerList.customer2);

      //cleanUp
      await customer.deleteCustomer(
        customerData.customer.firstname
      );
    });
});