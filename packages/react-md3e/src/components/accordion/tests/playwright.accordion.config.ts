import { fileURLToPath } from 'node:url';
import { defineConfig, devices } from '@playwright/test';

const root = fileURLToPath(new URL('../../../../../../', import.meta.url));

export default defineConfig({
  testDir: '.',
  testMatch: '**/*.browser.spec.ts',
  outputDir: `${root}test-results/accordion-browser`,
  retries: 0,
  workers: 1,
  forbidOnly: true,
  reporter: [['list'], [`${root}packages/react-md3e/tests/browser/ui-quality/spec-reporter.ts`]],
  use: {
    ...devices['Desktop Chrome'],
    baseURL: 'http://127.0.0.1:3100',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npm run start --workspace=@react-md3e/next-fixture -- --port 3100',
    cwd: root,
    url: 'http://127.0.0.1:3100',
    timeout: 30000,
    reuseExistingServer: false,
  },
});
