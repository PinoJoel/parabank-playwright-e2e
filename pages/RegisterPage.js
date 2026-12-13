class RegisterPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.firstName = page.locator('input[id="customer.firstName"]');
    this.lastName = page.locator('input[id="customer.lastName"]');
    this.address = page.locator('input[id="customer.address.street"]');
    this.city = page.locator('input[id="customer.address.city"]');
    this.state = page.locator('input[id="customer.address.state"]');
    this.zipCode = page.locator('input[id="customer.address.zipCode"]');
    this.phone = page.locator('input[id="customer.phoneNumber"]');
    this.ssn = page.locator('input[id="customer.ssn"]');
    this.username = page.locator('input[id="customer.username"]');
    this.password = page.locator('input[id="customer.password"]');
    this.confirmPassword = page.locator('input[id="repeatedPassword"]');
    this.submitButton = page.locator('input[value="Register"]');
    this.welcomeHeading = page.locator('#rightPanel h1.title');
  }

  async goto() {
    await this.page.goto('register.htm');
  }

  async registerUser(user) {
    await this.firstName.fill(user.firstName);
    await this.lastName.fill(user.lastName);
    await this.address.fill(user.address);
    await this.city.fill(user.city);
    await this.state.fill(user.state);
    await this.zipCode.fill(user.zipCode);
    await this.phone.fill(user.phone);
    await this.ssn.fill(user.ssn);
    await this.username.fill(user.username);
    await this.password.fill(user.password);
    await this.confirmPassword.fill(user.password);
    await this.submitButton.click();
  }
}

module.exports = { RegisterPage };
