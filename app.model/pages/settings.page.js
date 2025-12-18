const { expect } = require("@playwright/test");

class SettingsPage {
    constructor(page) {
        this.page = page;

        this.settingsPageButton = page.getByRole('link', { name: 'settings Settings' });
        this.teamProfileTab = page.getByRole('link', { name: 'TP Team Profile' });
        this.customActionsTab = page.getByRole('link', { name: 'CA Custom Actions' });
        this.questionsTab = page.getByRole('link', { name: 'Q Questions' });
        this.warehousesTab = page.getByRole('link', { name: 'W Warehouses' });

        this.createButton = page.getByRole('button', { name: 'Create' });
        this.updateButton = page.getByRole('button', { name: 'Update' });
        this.deleteButton = page.getByRole('button', { name: 'delete' });
        this.confirmButton = page.getByRole('button', { name: 'Confirm' });
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.addButton = page.getByRole('button', { name: 'add' });
        this.importButton = page.getByRole('button', { name: 'publish' });

        this.teamNameField = page.getByLabel('Team Name');
        this.teamLogoUpload = page.getByTestId('team-logo-upload');
        this.uploadButton = page.getByTestId('upload-file');

        this.emailSubjectField = page.getByLabel('Subject');
        this.emailBodyField = page.getByLabel('Body');
        this.smsBodyField = page.getByLabel('SMS Body');
        this.eventTriggerDropdown = page.getByTestId('event-trigger');

        this.questionTextField = page.getByLabel('Question');
        this.questionTypeDropdown = page.getByTestId('question-type');
        this.teamRegionCondition = page.getByTestId('team-region-condition');
        this.alcoholCondition = page.getByTestId('alcohol-condition');
        this.customFieldCondition = page.getByTestId('custom-field-condition');

        this.warehouseNameField = page.getByLabel('Warehouse Name');
        this.warehouseAddressField = page.getByLabel('Address');
        this.teamRegionFilter = page.getByTestId('team-region-filter');
        this.teamMemberFilter = page.getByTestId('team-member-filter');
        this.searchField = page.getByPlaceholder('Search');
        this.searchButton = page.getByRole('button', { name: 'search' });
    }

    async goToSettingsPage() {
        await this.settingsPageButton.click();
        await this.page.waitForTimeout(2000);
    }

    async goToTeamProfile() {
        await this.teamProfileTab.click();
        await this.page.waitForTimeout(1000);
    }

    async goToCustomActions() {
        await this.customActionsTab.click();
        await this.page.waitForTimeout(1000);
    }

    async goToQuestions() {
        await this.questionsTab.click();
        await this.page.waitForTimeout(1000);
    }

    async goToWarehouses() {
        await this.warehousesTab.click();
        await this.page.waitForTimeout(1000);
    }

    async createTeam(teamName) {
        await this.addButton.click();
        await this.teamNameField.fill(teamName);
        await this.createButton.click();
        await this.page.waitForTimeout(2000);
    }

    async updateTeamDetails(newTeamName) {
        await this.teamNameField.clear();
        await this.teamNameField.fill(newTeamName);
        await this.saveButton.click();
        await this.page.waitForTimeout(2000);
    }

    async updateTeamLogo(logoPath) {
        await this.teamLogoUpload.setInputFiles(logoPath);
        await this.saveButton.click();
        await this.page.waitForTimeout(2000);
    }

    async createEmailCustomAction(eventTrigger, subject, body) {
        await this.addButton.click();
        await this.eventTriggerDropdown.click();
        await this.page.getByRole('option', { name: eventTrigger }).click();
        await this.emailSubjectField.fill(subject);
        await this.emailBodyField.fill(body);
        await this.createButton.click();
        await this.page.waitForTimeout(2000);
    }

    async editEmailCustomAction(value, newSubject, newBody) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'Edit' }).click();
        await this.emailSubjectField.clear();
        await this.emailSubjectField.fill(newSubject);
        await this.emailBodyField.clear();
        await this.emailBodyField.fill(newBody);
        await this.updateButton.click();
        await this.page.waitForTimeout(2000);
    }

    async deleteEmailCustomAction(value) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'delete' }).click();
        await this.confirmButton.click();
        await this.page.waitForTimeout(1000);
    }

    async createSMSCustomAction(eventTrigger, smsBody) {
        await this.addButton.click();
        await this.eventTriggerDropdown.click();
        await this.page.getByRole('option', { name: eventTrigger }).click();
        await this.smsBodyField.fill(smsBody);
        await this.createButton.click();
        await this.page.waitForTimeout(2000);
    }

    async editSMSCustomAction(value, newSmsBody) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'Edit' }).click();
        await this.smsBodyField.clear();
        await this.smsBodyField.fill(newSmsBody);
        await this.updateButton.click();
        await this.page.waitForTimeout(2000);
    }

    async deleteSMSCustomAction(value) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'delete' }).click();
        await this.confirmButton.click();
        await this.page.waitForTimeout(1000);
    }

    async createQuestion(questionText, questionType) {
        await this.addButton.click();
        await this.questionTextField.fill(questionText);
        await this.questionTypeDropdown.click();
        await this.page.getByRole('option', { name: questionType }).click();
        await this.createButton.click();
        await this.page.waitForTimeout(2000);
    }

    async createQuestionWithTeamRegionCondition(questionText, questionType, teamRegion) {
        await this.addButton.click();
        await this.questionTextField.fill(questionText);
        await this.questionTypeDropdown.click();
        await this.page.getByRole('option', { name: questionType }).click();
        await this.teamRegionCondition.click();
        await this.page.getByRole('option', { name: teamRegion }).click();
        await this.createButton.click();
        await this.page.waitForTimeout(2000);
    }

    async createQuestionWithAlcoholCondition(questionText, questionType) {
        await this.addButton.click();
        await this.questionTextField.fill(questionText);
        await this.questionTypeDropdown.click();
        await this.page.getByRole('option', { name: questionType }).click();
        await this.alcoholCondition.click();
        await this.createButton.click();
        await this.page.waitForTimeout(2000);
    }

    async createQuestionWithCustomFieldCondition(questionText, questionType, customFieldValue) {
        await this.addButton.click();
        await this.questionTextField.fill(questionText);
        await this.questionTypeDropdown.click();
        await this.page.getByRole('option', { name: questionType }).click();
        await this.customFieldCondition.fill(customFieldValue);
        await this.createButton.click();
        await this.page.waitForTimeout(2000);
    }

    async editQuestion(value, newQuestionText) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'Edit' }).click();
        await this.questionTextField.clear();
        await this.questionTextField.fill(newQuestionText);
        await this.updateButton.click();
        await this.page.waitForTimeout(2000);
    }

    async deleteQuestion(value) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'delete' }).click();
        await this.confirmButton.click();
        await this.page.waitForTimeout(1000);
    }

    async createWarehouse(name, address) {
        await this.addButton.click();
        await this.warehouseNameField.fill(name);
        await this.warehouseAddressField.click();
        await this.warehouseAddressField.fill(address);
        await this.page.waitForTimeout(500);
        await this.page.getByText(address).click();
        await this.createButton.click();
        await this.page.waitForTimeout(2000);
    }

    async importWarehouse(filePath) {
        await this.importButton.click();
        await this.uploadButton.setInputFiles(filePath);
        await this.page.waitForTimeout(2000);
    }

    async updateWarehouse(value, newName) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'Edit' }).click();
        await this.warehouseNameField.clear();
        await this.warehouseNameField.fill(newName);
        await this.updateButton.click();
        await this.page.waitForTimeout(2000);
    }

    async deleteWarehouse(value) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'delete' }).click();
        await this.confirmButton.click();
        await this.page.waitForTimeout(1000);
    }

    async filterWarehousesByTeamRegion(teamRegion) {
        await this.teamRegionFilter.click();
        await this.page.getByRole('option', { name: teamRegion }).click();
        await this.page.waitForTimeout(1000);
    }

    async filterWarehousesByTeamMember(teamMember) {
        await this.teamMemberFilter.click();
        await this.page.getByRole('option', { name: teamMember }).click();
        await this.page.waitForTimeout(1000);
    }

    async searchWarehouse(value) {
        await this.searchField.click();
        await this.searchField.fill(value);
        await this.searchButton.click();
        await this.page.waitForTimeout(1000);
    }
}

module.exports = SettingsPage;
