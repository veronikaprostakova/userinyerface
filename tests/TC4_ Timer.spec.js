import { test, expect } from '#framework/ui/fixtures/browser.fixture.js';
import LoginFormPage from './pages/LoginFormPage.js';
import HomePage from './pages/HomePage.js';
import TimerPage from './pages/TimerPage.js';


test('Validate that timer starts from "00:00"', async ({ customBrowser: browser }) => {
  const homePage = new HomePage(browser.page);
  const timer = new TimerPage(browser.page);

  

  await test.step('Navigate to home page', async () => {
    expect(await homePage.isPageOpened(), `Welcome page isn't open.`).toBe(true);
  });

  await test.step('Timer is displayed.', async () => {
    await expect(timer.timer.locator, `Timer isn't displayed`).toBeVisible();
  });

  await test.step('Validate that timer starts from "00:00"', async () => {
    const timerStart = await timer.getTimer(); 
    expect(timerStart).toMatch(/^00:00/)
  });


});
