const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { RegisterPage } = require('../pages/RegisterPage');
const { AccountsPage } = require('../pages/AccountsPage');

function buildTestUser() {
  const suffix = Date.now().toString().slice(-6);
  return {
    firstName: 'Joel',
    lastName: 'PinoQA',
    address: 'Av. Colon 1234',
    city: 'Cordoba',
    state: 'CBA',
    zipCode: '5000',
    phone: '3515551234',
    ssn: `999-${suffix.slice(0, 2)}-${suffix.slice(2)}`,
    username: `jpino_qa_${suffix}`,
    password: 'QaPassword123!'
  };
}

test.describe('ParaBank E2E Banking Flows', () => {
  test('TC01 - Should reject login with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('invalid_user_xyz', 'wrong_pass_123');

    await expect(loginPage.errorMessage).toBeVisible();
  });

  test('TC02 - Should register a new customer and display Accounts Overview', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const accountsPage = new AccountsPage(page);
    const user = buildTestUser();

    await registerPage.goto();
    await registerPage.registerUser(user);

    await expect(registerPage.welcomeHeading).toContainText(`Welcome ${user.username}`);

    await accountsPage.openAccountsOverview();
    const count = await accountsPage.accountLinks.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('TC03 - Should open a new Savings account and transfer funds', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const accountsPage = new AccountsPage(page);
    const user = buildTestUser();

    await registerPage.goto();
    await registerPage.registerUser(user);
    await expect(registerPage.welcomeHeading).toContainText(`Welcome ${user.username}`);

    const newAccountId = await accountsPage.openNewSavingsAccount();
    expect(newAccountId).toMatch(/^\d+$/);

    await accountsPage.transferFunds(50);
    await expect(accountsPage.transferCompleteHeading).toContainText('Transfer Complete!');
  });

  test('TC04 - Should process a loan application request', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const accountsPage = new AccountsPage(page);
    const user = buildTestUser();

    await registerPage.goto();
    await registerPage.registerUser(user);
    await expect(registerPage.welcomeHeading).toContainText(`Welcome ${user.username}`);

    const status = await accountsPage.requestLoan(100, 20);
    expect(['Approved', 'Denied']).toContain(status);
  });
});
