import { Button, FileInput, Label } from "#framework/ui/elements/index.js";
import BasePage from "#framework/ui/page/BasePage.js";

export default class AvatarInterestsPage extends BasePage {
  constructor(page) {
    super(new Label(page.locator('.avatar-and-interests-page'), 'Avatar Interests page unique element'), 'Avatar Interests Page');
    this.uploadButton = new FileInput(page.locator('.avatar-and-interests__upload-button'), 'Upload button');
    this.interestListItem = page.locator('.avatar-and-interests__interests-list__item');
    this.nextButton = new Button(page.getByRole('button', { name: 'Next' }),  'Next button');
    this.page = page
  }
    async uploadFile(filePath) {
    const fileChooserPromise = this.page.waitForEvent('filechooser');
    await this.uploadButton.click();
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles(filePath);
  }

    async selectRandomItems(index){
      const total = await this.interestListItem.count();
      const indices = Array.from({ length: total }, (_, i) => i);
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
      const selectedIndices = indices.slice(0, index);
      for (const idx  of selectedIndices) {
        await this.interestListItem.nth(idx).locator('.checkbox__label').click();
      }                       
    }
   async clickNextButton() {
    await this.nextButton.click()
  }

}
