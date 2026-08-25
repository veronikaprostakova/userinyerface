import BasePage from "#framework/ui/page/BasePage.js";
import { Label } from "#framework/ui/elements/index.js"; 

export default class ThirdCardPage extends BasePage {
  constructor(page) {
    super(new Label(page.locator('.page-indicator').filter({ hasText: '3 / 4' }), 'third card page unique element'), 'Third Card Page');
  }
}