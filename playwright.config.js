import { defineConfig } from '@playwright/test';

const browserName = process.env.BROWSER || 'chromium';
const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests',

  workers: isCI ? 1 : undefined,

  forbidOnly: isCI,

  reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],

  use: {
    trace: 'retain-on-failure',
    video: 'on-first-retry',
    screenshot: 'only-on-failure',

    headless: true,
    viewport: null,
  },

  projects: [
    {
      name: browserName,
      use: {
        browserName,
        headless: true,
        viewport: null,
        launchOptions: {
          args: browserName === 'chromium' ? ['--start-maximized'] : [],
        },
      },
    },
  ],
});