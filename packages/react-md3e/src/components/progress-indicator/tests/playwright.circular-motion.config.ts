import { resolve } from 'node:path';
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: 'circular-motion.browser.spec.ts',
  outputDir: '../../../../../../test-results/progress-indicator-circular-motion',
  forbidOnly: true,
  retries: 0,
  workers: 1,
  reporter: 'list',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: 'http://127.0.0.1:6106',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npm run serve:storybook -- --port 6106',
    cwd: resolve(import.meta.dirname, '../../../../../..'),
    url: 'http://127.0.0.1:6106/iframe.html',
    reuseExistingServer: true,
    timeout: 30000,
  },
});
