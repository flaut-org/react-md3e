import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: 'popover-motion.browser.spec.ts',
  outputDir: '../../../../../../test-results/popover-motion',
  forbidOnly: true,
  retries: 0,
  workers: 1,
  reporter: 'list',
  use: {
    ...devices['Desktop Chrome'],
    viewport: { width: 1000, height: 720 },
    trace: 'retain-on-failure',
    video: 'on',
  },
});
