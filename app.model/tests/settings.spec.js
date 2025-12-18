const { test, expect } = require('@playwright/test');
const CommonAction = require('../pages/common.action.js');
const LoginPage = require('../pages/login.page.js');
const SettingsPage = require('../pages/settings.page.js');

const data = require('../data/test-data.json');
const settingsData = require('../data/settings-data.json');

test.describe("Settings - Team Profile Tests", () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        const action = new CommonAction(page);

        await action.navigateToApp();
        await loginPage.login(data.teamOwner.email, data.teamOwner.password);
        await action.fixedMenuBar();
    });

    test('Create a Team (for single user)', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToTeamProfile();
        await settings.createTeam(settingsData.teamProfile.teamName);
        await action.verifySuccessMessage('Team created successfully');
    });

    test('Update team details', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToTeamProfile();
        await settings.updateTeamDetails(settingsData.teamProfile.newTeamName);
        await action.verifySuccessMessage('Team updated successfully');
    });

    test('Update team logo', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToTeamProfile();
        await settings.updateTeamLogo(settingsData.teamProfile.logoPath);
        await action.verifySuccessMessage('Logo updated successfully');
    });
});

test.describe("Settings - Custom Actions Tests", () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        const action = new CommonAction(page);

        await action.navigateToApp();
        await loginPage.login(data.teamOwner.email, data.teamOwner.password);
        await action.fixedMenuBar();
    });

    test('Checking of Email Arrival for Started,Enroute,Complete event trigger', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToCustomActions();
        await settings.createEmailCustomAction(
            settingsData.customActions.emailEventTriggers.started,
            settingsData.customActions.emailSubject,
            settingsData.customActions.emailBody
        );
        await action.verifySuccessMessage('Custom action created');

        await settings.deleteEmailCustomAction(settingsData.customActions.emailSubject);
    });

    test('Checking of SMS Arrival for Started,Enroute,Complete event trigger', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToCustomActions();
        await settings.createSMSCustomAction(
            settingsData.customActions.emailEventTriggers.enroute,
            settingsData.customActions.smsBody
        );
        await action.verifySuccessMessage('Custom action created');

        await settings.deleteSMSCustomAction(settingsData.customActions.smsBody);
    });

    test('Create Custom Action Email config', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToCustomActions();
        await settings.createEmailCustomAction(
            settingsData.customActions.emailEventTriggers.complete,
            settingsData.customActions.emailSubject,
            settingsData.customActions.emailBody
        );
        await action.verifySuccessMessage('Custom action created');

        await settings.deleteEmailCustomAction(settingsData.customActions.emailSubject);
    });

    test('Edit Custom Action Email config', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToCustomActions();
        await settings.createEmailCustomAction(
            settingsData.customActions.emailEventTriggers.started,
            settingsData.customActions.emailSubject,
            settingsData.customActions.emailBody
        );
        await settings.editEmailCustomAction(
            settingsData.customActions.emailSubject,
            settingsData.customActions.newEmailSubject,
            settingsData.customActions.newEmailBody
        );
        await action.verifySuccessMessage('Custom action updated');

        await settings.deleteEmailCustomAction(settingsData.customActions.newEmailSubject);
    });

    test('Delete Custom Action Email config', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToCustomActions();
        await settings.createEmailCustomAction(
            settingsData.customActions.emailEventTriggers.started,
            settingsData.customActions.emailSubject,
            settingsData.customActions.emailBody
        );
        await settings.deleteEmailCustomAction(settingsData.customActions.emailSubject);
        await action.verifySuccessMessage('Custom action deleted');
    });

    test('Create SMS Custom Action config', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToCustomActions();
        await settings.createSMSCustomAction(
            settingsData.customActions.emailEventTriggers.started,
            settingsData.customActions.smsBody
        );
        await action.verifySuccessMessage('Custom action created');

        await settings.deleteSMSCustomAction(settingsData.customActions.smsBody);
    });

    test('Edit SMS Custom Action config', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToCustomActions();
        await settings.createSMSCustomAction(
            settingsData.customActions.emailEventTriggers.started,
            settingsData.customActions.smsBody
        );
        await settings.editSMSCustomAction(
            settingsData.customActions.smsBody,
            settingsData.customActions.newSmsBody
        );
        await action.verifySuccessMessage('Custom action updated');

        await settings.deleteSMSCustomAction(settingsData.customActions.newSmsBody);
    });

    test('Delete SMS Custom Action config', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToCustomActions();
        await settings.createSMSCustomAction(
            settingsData.customActions.emailEventTriggers.started,
            settingsData.customActions.smsBody
        );
        await settings.deleteSMSCustomAction(settingsData.customActions.smsBody);
        await action.verifySuccessMessage('Custom action deleted');
    });
});

test.describe("Settings - Questions Tests", () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        const action = new CommonAction(page);

        await action.navigateToApp();
        await loginPage.login(data.teamOwner.email, data.teamOwner.password);
        await action.fixedMenuBar();
    });

    test('Create questions', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToQuestions();
        await settings.createQuestion(
            settingsData.questions.questionText,
            settingsData.questions.questionTypes.text
        );
        await action.verifySuccessMessage('Question created');

        await settings.deleteQuestion(settingsData.questions.questionText);
    });

    test('Edit questions', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToQuestions();
        await settings.createQuestion(
            settingsData.questions.questionText,
            settingsData.questions.questionTypes.text
        );
        await settings.editQuestion(
            settingsData.questions.questionText,
            settingsData.questions.newQuestionText
        );
        await action.verifySuccessMessage('Question updated');

        await settings.deleteQuestion(settingsData.questions.newQuestionText);
    });

    test('Delete questions', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToQuestions();
        await settings.createQuestion(
            settingsData.questions.questionText,
            settingsData.questions.questionTypes.text
        );
        await settings.deleteQuestion(settingsData.questions.questionText);
        await action.verifySuccessMessage('Question deleted');
    });

    test('Configure Questions with Team Region condition', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToQuestions();
        await settings.createQuestionWithTeamRegionCondition(
            settingsData.questions.questionText,
            settingsData.questions.questionTypes.text,
            settingsData.questions.teamRegion
        );
        await action.verifySuccessMessage('Question created');

        await settings.deleteQuestion(settingsData.questions.questionText);
    });

    test('Configure Questions with Alcohol content condition', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToQuestions();
        await settings.createQuestionWithAlcoholCondition(
            settingsData.questions.questionText,
            settingsData.questions.questionTypes.checkbox
        );
        await action.verifySuccessMessage('Question created');

        await settings.deleteQuestion(settingsData.questions.questionText);
    });

    test('Configure Questions with custom field condition', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToQuestions();
        await settings.createQuestionWithCustomFieldCondition(
            settingsData.questions.questionText,
            settingsData.questions.questionTypes.text,
            settingsData.questions.customFieldValue
        );
        await action.verifySuccessMessage('Question created');

        await settings.deleteQuestion(settingsData.questions.questionText);
    });

    test('Checking of visibility of questions in mobile and app portal', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToQuestions();
        await settings.createQuestion(
            settingsData.questions.questionText,
            settingsData.questions.questionTypes.text
        );
        await action.checkRowValue(settingsData.questions.questionText);

        await settings.deleteQuestion(settingsData.questions.questionText);
    });
});

test.describe("Settings - Warehouses Tests", () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        const action = new CommonAction(page);

        await action.navigateToApp();
        await loginPage.login(data.teamOwner.email, data.teamOwner.password);
        await action.fixedMenuBar();
    });

    test('Filter by team region', async ({ page }) => {
        const settings = new SettingsPage(page);

        await settings.goToSettingsPage();
        await settings.goToWarehouses();
        await settings.filterWarehousesByTeamRegion(settingsData.questions.teamRegion);
    });

    test('Filter by team member', async ({ page }) => {
        const settings = new SettingsPage(page);

        await settings.goToSettingsPage();
        await settings.goToWarehouses();
        await settings.filterWarehousesByTeamMember('Automation Stop Member');
    });

    test('Search a warehouse', async ({ page }) => {
        const settings = new SettingsPage(page);

        await settings.goToSettingsPage();
        await settings.goToWarehouses();
        await settings.searchWarehouse(settingsData.warehouses.warehouseName);
    });

    test('Create warehouse', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToWarehouses();
        await settings.createWarehouse(
            settingsData.warehouses.warehouseName,
            settingsData.warehouses.warehouseAddress
        );
        await action.verifySuccessMessage('Warehouse created');

        await settings.deleteWarehouse(settingsData.warehouses.warehouseName);
    });

    test('Import warehouse', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToWarehouses();
        await settings.importWarehouse(settingsData.warehouses.uploadPath);
        await action.verifySuccessMessage('Import successful');
    });

    test('Update warehouse', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToWarehouses();
        await settings.createWarehouse(
            settingsData.warehouses.warehouseName,
            settingsData.warehouses.warehouseAddress
        );
        await settings.updateWarehouse(
            settingsData.warehouses.warehouseName,
            settingsData.warehouses.newWarehouseName
        );
        await action.verifySuccessMessage('Warehouse updated');

        await settings.deleteWarehouse(settingsData.warehouses.newWarehouseName);
    });

    test('Delete warehouse', async ({ page }) => {
        const settings = new SettingsPage(page);
        const action = new CommonAction(page);

        await settings.goToSettingsPage();
        await settings.goToWarehouses();
        await settings.createWarehouse(
            settingsData.warehouses.warehouseName,
            settingsData.warehouses.warehouseAddress
        );
        await settings.deleteWarehouse(settingsData.warehouses.warehouseName);
        await action.verifySuccessMessage('Warehouse deleted');
    });
});
