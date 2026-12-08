import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: 'timeline.browser.spec.ts',
  outputDir: '../../../../../../test-results/timeline-browser',
  forbidOnly: true,
  retries: 0,
  workers: 1,
  reporter: 'list',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: 'http://127.0.0.1:3136',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npm run start --workspace=@react-md3e/next-fixture -- --port 3136',
    url: 'http://127.0.0.1:3136/timeline',
    reuseExistingServer: false,
    timeout: 30000,
  },
});
