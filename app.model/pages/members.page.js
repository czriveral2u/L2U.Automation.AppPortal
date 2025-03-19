//Member Page = Page Object for Member Page
const { expect } = require("@playwright/test");


class MemberPage {
    constructor(page) {
        this.page = page;
        
        this.addMemberButton = page.getByTestId('member-add-member');
        this.teamRegionField = page.getByTestId('team-region').nth(1);
        this.teamRoleField = page.getByTestId('role-options').nth(1);
        this.emailField = page.getByTestId('member-email');
        this.firstnameField = page.getByTestId('member-firstname');
        this.lastnameField = page.getByTestId('member-lastname');
        this.setPasswordCheckbox = page.getByTestId('member-set-password');
        this.passwordField = page.getByTestId('member-password');

        this.settingsPageButton = page.getByRole('link', { name: 'settings Settings' });
        this.membersPageButton = page.getByRole('link', { name: 'M Members' });
        this.createButton = page.getByRole('button', { name: 'Create' });
        this.confirmButton = page.getByRole('button', { name: 'Confirm' });
        this.yesButton = page.getByRole('button', { name: 'Yes' });
        this.updateButton = page.getByRole('button', { name: 'Update Profile' });
        this.searchButton = page.getByRole('button', { name: 'search' });

        this.searchField = page.getByPlaceholder('Search');

        this.updateFirstnameField = page.getByLabel('First Name');
        this.updateLastnameField = page.getByLabel('Last Name');
        this.updateEmailField = page.getByLabel('Email Address', { exact: true });
        this.teamRegionSearch = page.getByLabel('Search for option').locator('span').first();

        this.disableToggle = page.getByText('Show disabled members');
    }

    async goToSettingsPage() {
        await this.settingsPageButton.click();
    }

    async goToMemberPage() {
        await this.membersPageButton.click();
    }

    async openAddMember() {
        await this.addMemberButton.click();
    }

    async selectTeamRegion(value) {
        await this.teamRegionField.click();
        await this.page.getByRole('button', { name: value }).click();
    }

    async selectTeamRole(value) {
        await this.teamRoleField.click();
        await this.page.getByRole('button', { name: value }).click();
    }

    async inputMemberDetails(email, fname, lname) {
        await this.emailField.fill(email);
        await this.firstnameField.fill(fname);
        await this.lastnameField.fill(lname);
    }

    async updateMemberDetails(email, fname, lname) {
        await this.updateEmailField.fill(email);
        await this.updateFirstnameField.fill(fname);
        await this.updateLastnameField.fill(lname);
    }

    async inputPassword(password) {
        await this.setPasswordCheckbox.click();
        await this.passwordField.fill(password);
    }

    async clickCreateMember() {
        await this.page.waitForTimeout(500);
        await this.createButton.click();
        await this.page.waitForTimeout(4000);
    }

    async clickConfirmButton() {
        await this.confirmButton.click();
    }

    async deleteMember(value) {  
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'delete' }).last().click();
        await this.yesButton.click();
        await this.page.waitForTimeout(2000);
    }

    async editMember(value) {  
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'Edit' }).last().click();
        await this.page.waitForTimeout(2000);
    }

    async clickUpdateMember() {
        await this.page.waitForTimeout(500);
        await this.updateButton.click();
        await this.yesButton.click();
        await this.page.waitForTimeout(2000);
    }

    async toggleDisableFilter() {
        await this.page.waitForTimeout(500);
        await this.disableToggle.click();
    }

    async disableMember(value) {  
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'block' }).last().click();
    }

    async searchMember(value) {
        await this.searchField.click();  
        await this.searchField.fill(value);
        await this.searchButton.click();
    }

    async searchTeamRegion(value) {
        await this.teamRegionSearch.click(); 
        await this.page.getByRole('option', { name: value }).locator('span').click();
    }

}

module.exports = MemberPage;  // Use `module.exports` for CommonJS  