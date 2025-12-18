const { test, expect } = require('@playwright/test');
const CommonAction = require('../pages/common.action.js');
const LoginPage = require('../pages/login.page.js');
const AccountingPage = require('../pages/accounting.page.js');

const data = require('../data/test-data.json');
const accountingData = require('../data/accounting-data.json');

test.describe("Accounting - Team Member Invoice Tests", () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        const action = new CommonAction(page);

        await action.navigateToApp();
        await loginPage.login(data.teamOwner.email, data.teamOwner.password);
        await action.fixedMenuBar();
    });

    test('Generation of Invoice for Completed Stops', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToTeamMemberInvoice();
        await accounting.generateInvoice();
        await action.verifySuccessMessage('Invoice generated successfully');
    });

    test('Generation of Invoice for Failed Stops', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToTeamMemberInvoice();
        await accounting.filterByStatus('Failed');
        await accounting.generateInvoice();
        await action.verifySuccessMessage('Invoice generated successfully');
    });

    test('Single deletion of Invoice', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToTeamMemberInvoice();
        await accounting.deleteInvoice(accountingData.teamMemberInvoice.teamMember);
        await action.verifySuccessMessage('Invoice deleted successfully');
    });

    test('Bulk deletion of Invoice', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToTeamMemberInvoice();
        await accounting.selectAll();
        await accounting.bulkDeleteInvoices();
        await action.verifySuccessMessage('Invoices deleted successfully');
    });

    test('Single updating of payment status', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToTeamMemberInvoice();
        await accounting.updatePaymentStatus(
            accountingData.teamMemberInvoice.teamMember,
            accountingData.teamMemberInvoice.paymentStatusPaid
        );
        await action.verifySuccessMessage('Payment status updated');
    });

    test('Bulk updating of payment status', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToTeamMemberInvoice();
        await accounting.selectAll();
        await accounting.bulkUpdatePaymentStatus(accountingData.teamMemberInvoice.paymentStatusPaid);
        await action.verifySuccessMessage('Payment status updated');
    });

    test('Single sending of email', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToTeamMemberInvoice();
        await accounting.sendEmail(accountingData.teamMemberInvoice.teamMember);
        await action.verifySuccessMessage('Email sent successfully');
    });

    test('Bulk sending of email', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToTeamMemberInvoice();
        await accounting.selectAll();
        await accounting.bulkSendEmail();
        await action.verifySuccessMessage('Emails sent successfully');
    });

    test('Download Invoice PDF', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToTeamMemberInvoice();
        await accounting.downloadInvoicePDF(
            accountingData.teamMemberInvoice.teamMember,
            accountingData.downloadPaths.teamMemberInvoicePDF
        );
        await action.fileExists(accountingData.downloadPaths.teamMemberInvoicePDF);
        await action.deleteFile(accountingData.downloadPaths.teamMemberInvoicePDF);
    });

    test('Download Invoice Excel', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToTeamMemberInvoice();
        await accounting.downloadInvoiceExcel(
            accountingData.teamMemberInvoice.teamMember,
            accountingData.downloadPaths.teamMemberInvoiceExcel
        );
        await action.fileExists(accountingData.downloadPaths.teamMemberInvoiceExcel);
        await action.deleteFile(accountingData.downloadPaths.teamMemberInvoiceExcel);
    });

    test('Exporting of Invoice', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToTeamMemberInvoice();
        await accounting.exportInvoices(accountingData.downloadPaths.exportedInvoices);
        await action.fileExists(accountingData.downloadPaths.exportedInvoices);
        await action.deleteFile(accountingData.downloadPaths.exportedInvoices);
    });

    test('Generate Team Member Invoice with Tax', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToTeamMemberInvoice();
        await accounting.generateInvoiceWithTax();
        await action.verifySuccessMessage('Invoice generated successfully');
    });

    test('Generate invoice for team member adjustment', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToTeamMemberInvoice();
        await accounting.createTeamMemberAdjustment(
            accountingData.adjustment.teamMemberDescription,
            accountingData.adjustment.teamMemberAmount
        );
        await action.verifySuccessMessage('Adjustment created successfully');
    });
});

test.describe("Accounting - Customer Invoice Tests", () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        const action = new CommonAction(page);

        await action.navigateToApp();
        await loginPage.login(data.teamOwner.email, data.teamOwner.password);
        await action.fixedMenuBar();
    });

    test('Generation of Invoice for Completed Stops - Customer', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToCustomerInvoice();
        await accounting.generateInvoice();
        await action.verifySuccessMessage('Invoice generated successfully');
    });

    test('Generation of Invoice for Failed Stops - Customer', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToCustomerInvoice();
        await accounting.filterByStatus('Failed');
        await accounting.generateInvoice();
        await action.verifySuccessMessage('Invoice generated successfully');
    });

    test('Single deletion of Invoice - Customer', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToCustomerInvoice();
        await accounting.deleteInvoice(accountingData.customerInvoice.customer);
        await action.verifySuccessMessage('Invoice deleted successfully');
    });

    test('Bulk deletion of Invoice - Customer', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToCustomerInvoice();
        await accounting.selectAll();
        await accounting.bulkDeleteInvoices();
        await action.verifySuccessMessage('Invoices deleted successfully');
    });

    test('Single updating of payment status - Customer', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToCustomerInvoice();
        await accounting.updatePaymentStatus(
            accountingData.customerInvoice.customer,
            accountingData.customerInvoice.paymentStatusPaid
        );
        await action.verifySuccessMessage('Payment status updated');
    });

    test('Bulk updating of payment status - Customer', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToCustomerInvoice();
        await accounting.selectAll();
        await accounting.bulkUpdatePaymentStatus(accountingData.customerInvoice.paymentStatusPaid);
        await action.verifySuccessMessage('Payment status updated');
    });

    test('Single sending of email - Customer', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToCustomerInvoice();
        await accounting.sendEmail(accountingData.customerInvoice.customer);
        await action.verifySuccessMessage('Email sent successfully');
    });

    test('Bulk sending of email - Customer', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToCustomerInvoice();
        await accounting.selectAll();
        await accounting.bulkSendEmail();
        await action.verifySuccessMessage('Emails sent successfully');
    });

    test('Download Invoice PDF - Customer', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToCustomerInvoice();
        await accounting.downloadInvoicePDF(
            accountingData.customerInvoice.customer,
            accountingData.downloadPaths.customerInvoicePDF
        );
        await action.fileExists(accountingData.downloadPaths.customerInvoicePDF);
        await action.deleteFile(accountingData.downloadPaths.customerInvoicePDF);
    });

    test('Download Invoice Excel - Customer', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToCustomerInvoice();
        await accounting.downloadInvoiceExcel(
            accountingData.customerInvoice.customer,
            accountingData.downloadPaths.customerInvoiceExcel
        );
        await action.fileExists(accountingData.downloadPaths.customerInvoiceExcel);
        await action.deleteFile(accountingData.downloadPaths.customerInvoiceExcel);
    });

    test('Generate invoice for customer adjustment', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToCustomerInvoice();
        await accounting.createCustomerAdjustment(
            accountingData.adjustment.customerDescription,
            accountingData.adjustment.customerAmount
        );
        await action.verifySuccessMessage('Adjustment created successfully');
    });

    test('Exporting of Invoice - Customer', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToCustomerInvoice();
        await accounting.exportInvoices(accountingData.downloadPaths.exportedInvoices);
        await action.fileExists(accountingData.downloadPaths.exportedInvoices);
        await action.deleteFile(accountingData.downloadPaths.exportedInvoices);
    });

    test('Generate Customer Invoice with Tax', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToCustomerInvoice();
        await accounting.generateInvoiceWithTax();
        await action.verifySuccessMessage('Invoice generated successfully');
    });
});

test.describe("Accounting - Review Charges Tests", () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        const action = new CommonAction(page);

        await action.navigateToApp();
        await loginPage.login(data.teamOwner.email, data.teamOwner.password);
        await action.fixedMenuBar();
    });

    test('Filter by customer', async ({ page }) => {
        const accounting = new AccountingPage(page);

        await accounting.goToAccountingPage();
        await accounting.goToReviewCharges();
        await accounting.filterByCustomer(accountingData.customerInvoice.customer);
    });

    test('Filter by status', async ({ page }) => {
        const accounting = new AccountingPage(page);

        await accounting.goToAccountingPage();
        await accounting.goToReviewCharges();
        await accounting.filterByStatus(accountingData.reviewCharges.statusPending);
    });

    test('Filter by start and end date', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        const startDate = await action.getPastDate();
        const endDate = await action.getCurrentDate();

        await accounting.goToAccountingPage();
        await accounting.goToReviewCharges();
        await accounting.filterByDateRange(startDate, endDate);
    });

    test('Single row recalculation', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToReviewCharges();
        await accounting.recalculateSingleRow(accountingData.customerInvoice.customer);
        await action.verifySuccessMessage('Recalculation complete');
    });

    test('Bulk row recalculation', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToReviewCharges();
        await accounting.selectAll();
        await accounting.bulkRecalculate();
        await action.verifySuccessMessage('Recalculation complete');
    });

    test('Single approval of jobs', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToReviewCharges();
        await accounting.approveSingleJob(accountingData.customerInvoice.customer);
        await action.verifySuccessMessage('Job approved');
    });

    test('Single disapprove of jobs', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToReviewCharges();
        await accounting.disapproveSingleJob(accountingData.customerInvoice.customer);
        await action.verifySuccessMessage('Job disapproved');
    });

    test('Bulk approval of jobs', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToReviewCharges();
        await accounting.selectAll();
        await accounting.bulkApproveJobs();
        await action.verifySuccessMessage('Jobs approved');
    });

    test('Bulk disapproval of jobs', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToReviewCharges();
        await accounting.selectAll();
        await accounting.bulkDisapproveJobs();
        await action.verifySuccessMessage('Jobs disapproved');
    });

    test('Create Team Member Adjustment', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToReviewCharges();
        await accounting.createTeamMemberAdjustment(
            accountingData.adjustment.teamMemberDescription,
            accountingData.adjustment.teamMemberAmount
        );
        await action.verifySuccessMessage('Adjustment created successfully');

        await accounting.deleteAdjustment(accountingData.adjustment.teamMemberDescription);
    });

    test('Create Customer Adjustment', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToReviewCharges();
        await accounting.createCustomerAdjustment(
            accountingData.adjustment.customerDescription,
            accountingData.adjustment.customerAmount
        );
        await action.verifySuccessMessage('Adjustment created successfully');

        await accounting.deleteAdjustment(accountingData.adjustment.customerDescription);
    });

    test('Approval of Team Member Adjustment', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToReviewCharges();
        await accounting.createTeamMemberAdjustment(
            accountingData.adjustment.teamMemberDescription,
            accountingData.adjustment.teamMemberAmount
        );
        await accounting.approveAdjustment(accountingData.adjustment.teamMemberDescription);
        await action.verifySuccessMessage('Adjustment approved');

        await accounting.deleteAdjustment(accountingData.adjustment.teamMemberDescription);
    });

    test('Approval of Customer Adjustment', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToReviewCharges();
        await accounting.createCustomerAdjustment(
            accountingData.adjustment.customerDescription,
            accountingData.adjustment.customerAmount
        );
        await accounting.approveAdjustment(accountingData.adjustment.customerDescription);
        await action.verifySuccessMessage('Adjustment approved');

        await accounting.deleteAdjustment(accountingData.adjustment.customerDescription);
    });

    test('Unapprove of Team Member Adjustment', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToReviewCharges();
        await accounting.createTeamMemberAdjustment(
            accountingData.adjustment.teamMemberDescription,
            accountingData.adjustment.teamMemberAmount
        );
        await accounting.approveAdjustment(accountingData.adjustment.teamMemberDescription);
        await accounting.unapproveAdjustment(accountingData.adjustment.teamMemberDescription);
        await action.verifySuccessMessage('Adjustment unapproved');

        await accounting.deleteAdjustment(accountingData.adjustment.teamMemberDescription);
    });

    test('Unapprove of Customer Adjustment', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToReviewCharges();
        await accounting.createCustomerAdjustment(
            accountingData.adjustment.customerDescription,
            accountingData.adjustment.customerAmount
        );
        await accounting.approveAdjustment(accountingData.adjustment.customerDescription);
        await accounting.unapproveAdjustment(accountingData.adjustment.customerDescription);
        await action.verifySuccessMessage('Adjustment unapproved');

        await accounting.deleteAdjustment(accountingData.adjustment.customerDescription);
    });

    test('Delete team member adjustment', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToReviewCharges();
        await accounting.createTeamMemberAdjustment(
            accountingData.adjustment.teamMemberDescription,
            accountingData.adjustment.teamMemberAmount
        );
        await accounting.deleteAdjustment(accountingData.adjustment.teamMemberDescription);
        await action.verifySuccessMessage('Adjustment deleted');
    });

    test('Delete customer adjustment', async ({ page }) => {
        const accounting = new AccountingPage(page);
        const action = new CommonAction(page);

        await accounting.goToAccountingPage();
        await accounting.goToReviewCharges();
        await accounting.createCustomerAdjustment(
            accountingData.adjustment.customerDescription,
            accountingData.adjustment.customerAmount
        );
        await accounting.deleteAdjustment(accountingData.adjustment.customerDescription);
        await action.verifySuccessMessage('Adjustment deleted');
    });
});
