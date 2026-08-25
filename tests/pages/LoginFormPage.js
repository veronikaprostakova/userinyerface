import { Button, TextBox, Label } from "#framework/ui/elements/index.js";
import BasePage from "#framework/ui/page/BasePage.js";

export default class LoginFormPage extends BasePage {
  constructor(page) {
    super(new Label(page.locator('.login-form'), 'login form page unique element'), 'Login Form Page');
    this.passwordField = new TextBox(page.getByPlaceholder('Choose Password'), 'Password Field');
    this.emailField = new TextBox(page.getByPlaceholder('Your email'), 'Email Field');
    this.domainField = new TextBox(page.getByPlaceholder('Domain'), 'Domain Field');
    this.domainDropdownOpen = new Button(page.locator('.dropdown__opener'), 'Domain Dropdown Open');
    this.domainListItems  = page.locator('.dropdown__list-item')
    this.nextButton = new Button(page.locator('.button--secondary').filter({ hasText: 'Next' }), 'Next button');
    this.termsAndConditionCheckbox = new Label(page.locator('label[for="accept-terms-conditions"]'), 'Terms and Condition Checkbox');    
  }

  async typePassword(password) {
    await this.passwordField.typeText(password);
  }
  async typeEmail(email) {
    await this.emailField.typeText(email);
  }
  async typeDomain(domain) {
    await this.domainField.typeText(domain);
  }
  async selectDomain(TDL) {
    await this.domainDropdownOpen.click()
    await this.domainListItems.filter({hasText: TDL}).click();
  }
  async checkTermsandConditionCheckbox() {
    await this.termsAndConditionCheckbox.click();
  }
  async clickNextButton() {
    await this.nextButton.click()
  }
}
