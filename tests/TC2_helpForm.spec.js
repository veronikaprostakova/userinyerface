import { test, expect } from '#framework/ui/fixtures/browser.fixture.js';
import HomePage from './pages/HomePage.js';
import HelpFormPage from './pages/HelpFormPage.js';


test('User can hide help form', async ({ customBrowser: browser }) => {
  const homePage = new HomePage(browser.page);
  const helpForm = new HelpFormPage(browser.page);

  

  await test.step('Navigate to home page', async () => {
    expect(await homePage.isPageOpened(), `Welcome page isn't open.`).toBe(true);
  });

  await test.step('Help form is displayed.', async () => {
    await expect(helpForm.helpForm.locator, `Help form isn't displayed`).toBeVisible();
  });

  await test.step('Hide help form.', async () => {
    await helpForm.hiddenHelpForm(); 
  });

  await test.step('Form content is hidden.', async () => {
    await expect(helpForm.helpForm, `Help form isn't hidden`).toHaveClass(/is-hidden/);  
  });

});
