import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: 'selection-indicator-motion.browser.spec.ts',
  outputDir: '../../../../../../test-results/ui-review/all-slots-2026-12-02/list-item/indicator-browser',
  forbidOnly: true,
  retries: 0,
  workers: 1,
  reporter: 'list',
  use: { ...devices['Desktop Chrome'], trace: 'retain-on-failure' },
});
