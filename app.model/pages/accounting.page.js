const { expect } = require("@playwright/test");

class AccountingPage {
    constructor(page) {
        this.page = page;

        this.settingsPageButton = page.getByRole('link', { name: 'settings Settings' });
        this.accountingPageButton = page.getByRole('link', { name: 'account_balance Accounting' });
        this.teamMemberInvoiceTab = page.getByRole('tab', { name: 'Team Member Invoice' });
        this.customerInvoiceTab = page.getByRole('tab', { name: 'Customer Invoice' });
        this.reviewChargesTab = page.getByRole('tab', { name: 'Review Charges' });

        this.generateInvoiceButton = page.getByRole('button', { name: 'Generate Invoice' });
        this.deleteButton = page.getByRole('button', { name: 'delete' });
        this.confirmButton = page.getByRole('button', { name: 'Confirm' });
        this.exportButton = page.getByRole('button', { name: 'get_app' });
        this.sendEmailButton = page.getByRole('button', { name: 'email' });
        this.downloadPDFButton = page.getByRole('button', { name: 'picture_as_pdf' });
        this.downloadExcelButton = page.getByRole('button', { name: 'table_chart' });
        this.recalculateButton = page.getByRole('button', { name: 'Recalculate' });
        this.approveButton = page.getByRole('button', { name: 'Approve' });
        this.disapproveButton = page.getByRole('button', { name: 'Disapprove' });
        this.createAdjustmentButton = page.getByRole('button', { name: 'Create Adjustment' });

        this.selectAllCheckbox = page.locator('.md-table-head-label > .md-checkbox > .md-checkbox-container');
        
        this.customerFilter = page.getByTestId('customer-filter');
        this.statusFilter = page.getByTestId('status-filter');
        this.startDateFilter = page.getByTestId('start-date');
        this.endDateFilter = page.getByTestId('end-date');
        this.searchButton = page.getByRole('button', { name: 'search' });

        this.paymentStatusDropdown = page.getByTestId('payment-status');
        
        this.adjustmentDescriptionField = page.getByLabel('Description');
        this.adjustmentAmountField = page.getByLabel('Amount');
        this.adjustmentTypeField = page.getByTestId('adjustment-type');
    }

    async goToAccountingPage() {
        await this.accountingPageButton.click();
        await this.page.waitForTimeout(2000);
    }

    async goToTeamMemberInvoice() {
        await this.teamMemberInvoiceTab.click();
        await this.page.waitForTimeout(1000);
    }

    async goToCustomerInvoice() {
        await this.customerInvoiceTab.click();
        await this.page.waitForTimeout(1000);
    }

    async goToReviewCharges() {
        await this.reviewChargesTab.click();
        await this.page.waitForTimeout(1000);
    }

    async generateInvoice() {
        await this.generateInvoiceButton.click();
        await this.page.waitForTimeout(2000);
    }

    async selectInvoice(value) {
        await this.page.getByRole('row', { name: value }).locator('.md-checkbox-container').click();
    }

    async selectAll() {
        await this.selectAllCheckbox.click();
    }

    async deleteInvoice(value) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'delete' }).click();
        await this.confirmButton.click();
        await this.page.waitForTimeout(1000);
    }

    async bulkDeleteInvoices() {
        await this.deleteButton.click();
        await this.confirmButton.click();
        await this.page.waitForTimeout(1000);
    }

    async updatePaymentStatus(invoiceValue, status) {
        await this.page.getByRole('row', { name: invoiceValue }).getByTestId('payment-status').click();
        await this.page.getByRole('option', { name: status }).click();
        await this.page.waitForTimeout(1000);
    }

    async bulkUpdatePaymentStatus(status) {
        await this.paymentStatusDropdown.click();
        await this.page.getByRole('option', { name: status }).click();
        await this.page.waitForTimeout(1000);
    }

    async sendEmail(value) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'email' }).click();
        await this.page.waitForTimeout(1000);
    }

    async bulkSendEmail() {
        await this.sendEmailButton.click();
        await this.page.waitForTimeout(1000);
    }

    async downloadInvoicePDF(value, filePath) {
        const downloadPromise = this.page.waitForEvent('download');
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'picture_as_pdf' }).click();
        const download = await downloadPromise;
        await download.saveAs(filePath);
    }

    async downloadInvoiceExcel(value, filePath) {
        const downloadPromise = this.page.waitForEvent('download');
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'table_chart' }).click();
        const download = await downloadPromise;
        await download.saveAs(filePath);
    }

    async exportInvoices(filePath) {
        const downloadPromise = this.page.waitForEvent('download');
        await this.exportButton.click();
        const download = await downloadPromise;
        await download.saveAs(filePath);
    }

    async filterByCustomer(customer) {
        await this.customerFilter.click();
        await this.page.getByRole('option', { name: customer }).click();
        await this.page.waitForTimeout(1000);
    }

    async filterByStatus(status) {
        await this.statusFilter.click();
        await this.page.getByRole('option', { name: status }).click();
        await this.page.waitForTimeout(1000);
    }

    async filterByDateRange(startDate, endDate) {
        await this.startDateFilter.fill(startDate);
        await this.endDateFilter.fill(endDate);
        await this.searchButton.click();
        await this.page.waitForTimeout(1000);
    }

    async recalculateSingleRow(value) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'Recalculate' }).click();
        await this.page.waitForTimeout(2000);
    }

    async bulkRecalculate() {
        await this.recalculateButton.click();
        await this.page.waitForTimeout(2000);
    }

    async approveSingleJob(value) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'Approve' }).click();
        await this.page.waitForTimeout(1000);
    }

    async disapproveSingleJob(value) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'Disapprove' }).click();
        await this.page.waitForTimeout(1000);
    }

    async bulkApproveJobs() {
        await this.approveButton.click();
        await this.confirmButton.click();
        await this.page.waitForTimeout(1000);
    }

    async bulkDisapproveJobs() {
        await this.disapproveButton.click();
        await this.confirmButton.click();
        await this.page.waitForTimeout(1000);
    }

    async createTeamMemberAdjustment(description, amount) {
        await this.createAdjustmentButton.click();
        await this.adjustmentDescriptionField.fill(description);
        await this.adjustmentAmountField.fill(amount);
        await this.adjustmentTypeField.click();
        await this.page.getByRole('option', { name: 'Team Member' }).click();
        await this.page.getByRole('button', { name: 'Create' }).click();
        await this.page.waitForTimeout(2000);
    }

    async createCustomerAdjustment(description, amount) {
        await this.createAdjustmentButton.click();
        await this.adjustmentDescriptionField.fill(description);
        await this.adjustmentAmountField.fill(amount);
        await this.adjustmentTypeField.click();
        await this.page.getByRole('option', { name: 'Customer' }).click();
        await this.page.getByRole('button', { name: 'Create' }).click();
        await this.page.waitForTimeout(2000);
    }

    async approveAdjustment(value) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'Approve' }).click();
        await this.page.waitForTimeout(1000);
    }

    async unapproveAdjustment(value) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'Unapprove' }).click();
        await this.page.waitForTimeout(1000);
    }

    async deleteAdjustment(value) {
        await this.page.getByRole('row', { name: value }).getByRole('button', { name: 'delete' }).click();
        await this.confirmButton.click();
        await this.page.waitForTimeout(1000);
    }

    async generateInvoiceWithTax() {
        await this.generateInvoiceButton.click();
        await this.page.getByTestId('include-tax').click();
        await this.page.getByRole('button', { name: 'Generate' }).click();
        await this.page.waitForTimeout(2000);
    }
}

module.exports = AccountingPage;
