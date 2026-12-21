import { defineConfig, devices } from '@playwright/test';

const base = process.env.DOCS_BASE_PATH || '';
const baseURL = `http://127.0.0.1:3272${base}/`;

export default defineConfig({
  testDir: './apps/docs/tests',
  testMatch: 'site.spec.ts',
  forbidOnly: true,
  retries: 0,
  workers: 1,
  outputDir: 'test-results/docs',
  use: { ...devices['Desktop Chrome'], baseURL, trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  webServer: {
    command: `npm run serve:docs -- --base=${base}/`,
    url: baseURL,
    reuseExistingServer: false,
  },
});
