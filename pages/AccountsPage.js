class AccountsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    // Navigation links
    this.accountsOverviewLink = page.getByRole('link', { name: 'Accounts Overview' });
    this.openNewAccountLink = page.getByRole('link', { name: 'Open New Account' });
    this.transferFundsLink = page.getByRole('link', { name: 'Transfer Funds' });
    this.requestLoanLink = page.getByRole('link', { name: 'Request Loan' });

    // Accounts Overview
    this.accountTable = page.locator('#accountTable');
    this.accountLinks = page.locator('#accountTable tbody tr td a');

    // Open New Account
    this.accountTypeSelect = page.locator('#type');
    this.fromAccountSelect = page.locator('#fromAccountId');
    this.openAccountButton = page.locator('input[value="Open New Account"]');
    this.newAccountId = page.locator('#newAccountId');

    // Transfer Funds
    this.transferAmountInput = page.locator('#amount');
    this.transferFromSelect = page.locator('#fromAccountId');
    this.transferToSelect = page.locator('#toAccountId');
    this.transferButton = page.locator('input[value="Transfer"]');
    this.transferCompleteHeading = page.locator('#showResult h1.title');

    // Request Loan
    this.loanAmountInput = page.locator('#amount');
    this.downPaymentInput = page.locator('#downPayment');
    this.applyLoanButton = page.locator('input[value="Apply Now"]');
    this.loanStatus = page.locator('#loanStatus');
  }

  async openAccountsOverview() {
    await this.accountsOverviewLink.click();
    await this.accountTable.waitFor({ state: 'visible' });
    await this.accountLinks.first().waitFor({ state: 'visible', timeout: 15000 });
  }

  async openNewSavingsAccount() {
    await this.openNewAccountLink.click();
    await this.accountTypeSelect.selectOption('1'); // 1 = SAVINGS
    await this.page.waitForTimeout(800);
    await this.openAccountButton.click();
    await this.newAccountId.waitFor({ state: 'visible' });
    return (await this.newAccountId.innerText()).trim();
  }

  async transferFunds(amount) {
    await this.transferFundsLink.click();
    await this.transferAmountInput.waitFor({ state: 'visible' });
    await this.page.waitForTimeout(800);
    await this.transferAmountInput.fill(String(amount));
    await this.transferButton.click();
    await this.transferCompleteHeading.waitFor({ state: 'visible' });
  }

  async requestLoan(amount, downPayment) {
    await this.requestLoanLink.click();
    await this.loanAmountInput.waitFor({ state: 'visible' });
    await this.loanAmountInput.fill(String(amount));
    await this.downPaymentInput.fill(String(downPayment));
    await this.applyLoanButton.click();
    await this.loanStatus.waitFor({ state: 'visible' });
    return (await this.loanStatus.innerText()).trim();
  }
}

module.exports = { AccountsPage };
