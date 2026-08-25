import BasePage from "#framework/ui/page/BasePage.js";
import { Label } from '#framework/ui/elements/index.js';

export default class HomePage extends BasePage {
  constructor(page) {
    super(new Label(page.getByText('Hi and welcome to User Inyerface,'), 'home page unique element'), 'Home Page');
    this.hereLink = new Label(page.getByRole('link', { name: 'HERE' }), 'Here link');
  }

  async clickHereLink() {
    await this.hereLink.click();
  }
}
