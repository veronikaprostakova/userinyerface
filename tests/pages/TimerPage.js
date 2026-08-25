import { Label } from "#framework/ui/elements/index.js";
import BasePage from "#framework/ui/page/BasePage.js";

export default class TimerPage extends BasePage {
  constructor(page) {
    super(new Label(page.locator('.modal__content'), 'timer modal unique element'), 'timer modal');
    this.timer = new Label(page.locator('.timer--white'), 'Timer');

  }

  async getTimer() {
   return await this.timer.getText();
  }
}
