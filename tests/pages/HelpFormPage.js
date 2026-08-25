import { Button, Label } from "#framework/ui/elements/index.js";
import BasePage from "#framework/ui/page/BasePage.js";

export default class HelpFormPage extends BasePage {
  constructor(page) {
    super(new Label(page.locator('.help-form'), 'help form unique element'), 'Help Form');
    this.sendToBottom = new Button (page.getByRole('button', { name: 'Send to bottom' }),'Send to bottom button')
    this.helpForm = new Label (page.locator('.help-form'), 'Help Form');

  }
    async hiddenHelpForm() {
        await this.sendToBottom.click();
    }

}
