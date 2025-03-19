const { test, expect } = require('@playwright/test');
const CommonAction = require('../pages/common.action.js'); 
const LoginPage = require('../pages/login.page.js'); 
const MemberPage = require('../pages/members.page.js'); // Use `require` for CommonJS

const data  = require('../data/test-data.json');
const memberdata  = require('../data/member-data.json');

test.describe("Member Tests", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page); 
    const action = new CommonAction(page); 

    await action.navigateToApp(); //Open App Portal
    await loginPage.login(data.teamOwner.email, data.teamOwner.password); //Login to App portal
    await action.fixedMenuBar();
  });

    test('Adding of Members', async ({ page }) => {
        const member = new MemberPage(page);
        const action = new CommonAction(page);

        let randomEmail = await action.getRandomEmail();
        
        await member.goToSettingsPage();
        await member.goToMemberPage();
        await member.openAddMember();
        await member.selectTeamRegion(
            memberdata.member.teamRegion,
        );
        await member.inputMemberDetails(
            randomEmail.toString(),
            memberdata.member.firstname,
            memberdata.member.lastname
        );
        await member.inputPassword(
            memberdata.member.password,
        );
        await member.clickCreateMember(); //click create button
        await member.clickConfirmButton(); //click create button
        //await action.verifySuccessMessage('Successfully created member.');    

        await action.checkTextVisible(memberdata.member.firstname + " " + memberdata.member.lastname);
        //cleanUp
        await member.deleteMember(
            memberdata.member.firstname
        );
    });

    test('Editing of Members', async ({ page }) => {
        const member = new MemberPage(page);
        const action = new CommonAction(page);

        let randomEmail = await action.getRandomEmail();
        
        await member.goToSettingsPage();
        await member.goToMemberPage();
        await member.openAddMember();
        await member.selectTeamRegion(
            memberdata.member.teamRegion,
        );
        await member.inputMemberDetails(
            randomEmail.toString(),
            memberdata.member.firstname,
            memberdata.member.lastname
        );
        await member.inputPassword(
            memberdata.member.password,
        );
        await member.clickCreateMember(); //click create button
        await member.clickConfirmButton(); //click create button
        //await action.verifySuccessMessage('Successfully created member.');    

        await member.editMember(
            memberdata.member.firstname
        );
        let newRandomEmail = await action.getRandomEmail();
        await member.updateMemberDetails(
            newRandomEmail.toString(),
            memberdata.member.newFirstname,
            memberdata.member.newLastname
        );
        await member.clickUpdateMember();
        await action.verifySuccessMessage('Member profile successfully updated');   

        //cleanUp
        await member.goToMemberPage();
        await member.deleteMember(
            memberdata.member.firstname
        );
    });

    test.only('Disabling of Members', async ({ page }) => {
        const member = new MemberPage(page);
        const action = new CommonAction(page);

        let randomEmail = await action.getRandomEmail();
        
        await member.goToSettingsPage();
        await member.goToMemberPage();
        await member.openAddMember();
        await member.selectTeamRegion(
            memberdata.member.teamRegion,
        );
        await member.inputMemberDetails(
            randomEmail.toString(),
            memberdata.member.firstname,
            memberdata.member.lastname
        );
        await member.inputPassword(
            memberdata.member.password,
        );
        await member.clickCreateMember(); //click create button
        await member.clickConfirmButton(); //click create button
        //await action.verifySuccessMessage('Successfully created member.');    

        await member.disableMember(
            memberdata.member.firstname
        );
        await action.verifySuccessMessage('Member disabled!');
        await member.toggleDisableFilter();
        await action.checkTextVisible(memberdata.member.firstname + " " + memberdata.member.lastname);
        //cleanUp
        await member.deleteMember(
            memberdata.member.firstname
        );
    });

    test('Search a team member', async ({ page }) => {
        const member = new MemberPage(page);
        const action = new CommonAction(page);

        let randomEmail = await action.getRandomEmail();
        
        await member.goToSettingsPage();
        await member.goToMemberPage();
        await member.openAddMember();
        await member.selectTeamRegion(
            memberdata.member.teamRegion,
        );
        await member.inputMemberDetails(
            randomEmail.toString(),
            memberdata.member.firstname,
            memberdata.member.lastname
        );
        await member.inputPassword(
            memberdata.member.password,
        );
        await member.clickCreateMember(); //click create button
        await member.clickConfirmButton(); //click create button
        //await action.verifySuccessMessage('Successfully created member.');    

        await member.searchMember(
            memberdata.member.firstname + " " +
            memberdata.member.lastname
          );
    
          await action.checkTextVisible(memberdata.member.firstname + " " + memberdata.member.lastname);
          await action.checkTextNotVisible(memberdata.memberList.member1);
          await action.checkTextNotVisible(memberdata.memberList.member2);
        //cleanUp
        await member.deleteMember(
            memberdata.member.firstname
        );
    });

    test('Filter by team region', async ({ page }) => {
        const member = new MemberPage(page);
        const action = new CommonAction(page);

        let randomEmail = await action.getRandomEmail();
        
        await member.goToSettingsPage();
        await member.goToMemberPage();
        await member.openAddMember();
        await member.selectTeamRegion(
            memberdata.member.teamRegion,
        );
        await member.inputMemberDetails(
            randomEmail.toString(),
            memberdata.member.firstname,
            memberdata.member.lastname
        );
        await member.inputPassword(
            memberdata.member.password,
        );
        await member.clickCreateMember(); //click create button
        await member.clickConfirmButton(); //click create button
        //await action.verifySuccessMessage('Successfully created member.');    

        await member.searchTeamRegion(
            memberdata.member.teamRegion,
        );
    
          await action.checkTextVisible(memberdata.member.firstname + " " + memberdata.member.lastname);
          await action.checkTextNotVisible(memberdata.memberList.member1);
          await action.checkTextNotVisible(memberdata.memberList.member2);
        //cleanUp
        await member.deleteMember(
            memberdata.member.firstname
        );
    });

});