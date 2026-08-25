import { test, expect } from '#framework/ui/fixtures/browser.fixture.js';
import CookiesBannerPage from './pages/CookiesBannerPage.js';
import HomePage from './pages/HomePage.js';


test('User can accept cookies banner', async ({ customBrowser: browser }) => {
  const homePage = new HomePage(browser.page);
  const cookiesBanner = new CookiesBannerPage(browser.page);

  

  await test.step('Navigate to home page', async () => {
    expect(await homePage.isPageOpened(), `Welcome page isn't open.`).toBe(true);
  });

  await test.step('Сookies banner is displayed.', async () => {
    await expect(cookiesBanner.cookiesBanner.locator, `Сookies banner isn't displayed`).toBeVisible();
  });

  await test.step('Accept cookies.', async () => {
    await cookiesBanner.clickAcceptCookies(); 
  });

  await test.step('Сookies banner is hidden.', async () => {
    await expect(cookiesBanner.cookiesBanner.locator,`Cookies banner is still visible`).toBeHidden(); 
  });

});
