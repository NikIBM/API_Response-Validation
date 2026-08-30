import { defineConfig } from '@playwright/test';

/**
 * Playwright configuration for the API Response Validation framework.
 * No browser is launched — all tests use page.route() intercepts.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html', { open: 'never' }], ['list']],

  use: {
    /* page.route() works without navigating anywhere, but the page context
       needs a base URL so Playwright does not complain about relative URLs. */
    baseURL: 'https://mock-api.example.com',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'api-validation',
      // No browser device needed – chromium headless is the lightest option
      use: {},
    },
  ],
});
