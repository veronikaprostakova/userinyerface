import { test, expect } from '#framework/ui/fixtures/browser.fixture.js';
import { generateEmail, generatePassword }  from './helpers/testData.js';
import LoginFormPage from './pages/LoginFormPage.js';
import AvatarInterestsPage from './pages/AvatarInterestsPage.js';
import HomePage from './pages/HomePage.js';
import testData from '#framework/config/testdata.json' with { type: 'json' };
import ThirdCardPage from './pages/ThirdCardPage.js';


test('User can complete steps 1-2: credentials, interests and photo', async ({ customBrowser: browser }) => {
  const homePage = new HomePage(browser.page);
  const loginForm = new LoginFormPage(browser.page);
  const avatarInterests = new AvatarInterestsPage(browser.page);
  const thirdCard = new ThirdCardPage(browser.page);

  const email = generateEmail();       
  const password = generatePassword(email); 

  await test.step('Navigate to home page', async () => {
    expect(await homePage.isPageOpened(), `Welcome page isn't open.`).toBe(true);
  });

  await test.step('Click HERE link to navigate to the next page', async () => {
    await homePage.clickHereLink();
    expect(await loginForm.isPageOpened(), `The '1' card isn't open.`).toBe(true);
  });

  await test.step('Input random valid email', async () => {
    await loginForm.typeEmail(email); 
  });

  await test.step('Input random valid password', async () => {
    await loginForm.typePassword(password); 
  });

  await test.step('Select domain ".com"', async () => {
    await loginForm.typeDomain("auto");
    await loginForm.selectDomain(".com");
  });

  await test.step('Accept terms and conditions', async () => {
    await loginForm.checkTermsandConditionCheckbox();
  });

  await test.step('Click Next button and verify card 2 is opened', async () => {
    await loginForm.clickNextButton();
    await browser.page.waitForTimeout(1000);
    expect(await avatarInterests.isPageOpened(), `The '2' card isn't open.`).toBe(true);
  });

  await test.step('Upload avatar image', async () => {
    await avatarInterests.uploadFile(testData.fileForUpload);
  });

  await test.step('Choose 2 random interests', async () => {
    await avatarInterests.selectRandomItems(2);

  });

  await test.step('Click Next button and verify card 3 is opened', async () => {
    await avatarInterests.clickNextButton();
    expect(await thirdCard.isPageOpened(), `The '3' card isn't open.`).toBe(true);
  });
  
});
