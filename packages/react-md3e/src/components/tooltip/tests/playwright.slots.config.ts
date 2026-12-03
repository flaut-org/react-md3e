import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: 'tooltip-slots.browser.spec.ts',
  outputDir: '../../../../../../test-results/ui-review/all-slots-2026-12-02/tooltip/browser',
  forbidOnly: true,
  retries: 0,
  workers: 1,
  reporter: 'list',
  use: { ...devices['Desktop Chrome'], trace: 'retain-on-failure' },
});
