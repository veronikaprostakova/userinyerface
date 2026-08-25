import { Button, Label } from "#framework/ui/elements/index.js";
import BasePage from "#framework/ui/page/BasePage.js";

export default class CookiesBannerPage extends BasePage {
  constructor(page) {
    super(new Label(page.locator('.cookies'), 'cookies banner page unique element'), 'Cookies Banner Page');
    this.acceptCookies = new Button(page.locator('.cookies').getByRole('button', { name: 'Not really, no' }), 'Accept cookies button');
    this.cookiesBanner = new Label(page.locator('.cookies'), 'Cookies Banner');
  }

  async clickAcceptCookies() {
    await this.acceptCookies.click();
  }
}
