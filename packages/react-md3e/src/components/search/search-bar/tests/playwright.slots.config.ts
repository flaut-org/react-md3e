import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: 'search-bar-slots.browser.spec.ts',
  outputDir: '../../../../../../../test-results/ui-review/css-customization/search-bar/browser',
  forbidOnly: true,
  retries: 0,
  workers: 1,
  reporter: 'list',
  use: { ...devices['Desktop Chrome'], trace: 'retain-on-failure' },
});
